---
slug: kov-a-receipt-for-ai-written-code
title: "How do 100× engineers work together?"
description: "Why I’m building Kov to help engineers and coding agents agree on scope, hand off work, and verify changes to a shared codebase."
authors: [niko]
tags: [ai-agent, coding-agent, evaluation]
---

Say three engineers open pull requests before lunch. One fixes a payment webhook that charges customers twice, another changes the authentication middleware, and a third adds a new billing event. Each has a coding agent. Each branch has green tests. The person reviewing the changes still has to work out which edits were agreed, which tests ran, and whether those results apply after the branches come together.

That’s the problem I’m building Kov for. I use *100× engineer* as shorthand for an engineer who can direct many strands of work with agents. It’s a design ambition. If several engineers can each have that much work in flight, how do they share a codebase without spending the day reconstructing decisions from other people’s agent sessions? I want Kov to sit in the middle of those handoffs. The person approving the work, the agent writing it, and the system checking it should be able to point to the same task and the same commit.

<!-- truncate -->

## The problem with one epic and three separate branches

In the example above, the billing agent might discover that authentication normalises the webhook’s idempotency key. It could make a small edit there and get its tests to pass. Meanwhile, the authentication team is replacing that very code. Git might flag a conflict if both changes touch the same lines. It could also merge them cleanly and leave the two branches with incompatible assumptions about the key.

![Billing, authentication, and events engineers work on the same payments epic. Their branches can pass independently even when they disagree about the shared payment key. The reviewer has to recover ownership and find out what ran on the combined change.](./kov-epic-problem.svg)

## How Kov helps the team work through the epic

I want the billing engineer to see that decision while there’s still time to make it. The agent can raise the dependency while keeping its candidate inside the approved scope. The two owners can agree who owns key normalisation and where to prove it works. If that changes what the task permits, they can amend the contract and review it again. Once work lands together, the evidence needs to be about the code as it will actually land.

![The team agrees ownership, dependencies, and checks, then approves a contract for each task. Kov checks each candidate. A failure goes back for a decision or repair. Passing evidence goes to review and protected CI for the integrated candidate.](./kov-epic-solution.svg)

I’d keep the shared epic in the team’s tracker and give each workstream its own Kov task and worktree. The task owners agree where key normalisation lives. The billing contract can then point to the expected key behaviour and test the retry without editing the authentication code.

Kov gives those conversations a record that can travel with the work. A contract identifies the task, the base commit, the paths an agent may change, and the checks the result must pass. A teammate taking over can read the agreement and the current finding from the worktree. A reviewer can open the report and trace a result to the commit it came from. Both can go straight to the decision they need to make.

<span id="what-i-agree-to-before-the-first-edit"></span>

## What I’d approve for the webhook fix

“Fix duplicate payments” leaves the agent plenty of room. I’d narrow the task to a single requirement. Two deliveries with the same idempotency key arriving at the same time should result in one transaction. I’d allow edits under `internal/billing/**` and forbid edits under `internal/auth/**`. Then I’d look at the gate command and decide whether it checks the behaviour I care about. That example is based on the integration test in Kov’s repo.

![A human-approved agreement and a commit from the coding agent enter Kov, which checks the candidate and records the results.](./kov-roles.svg)

Kov gives the checked contract a digest. That’s the version I approve, including the scope and checks I just read. When the agent brings back a candidate, Kov checks the Git diff against that scope before it runs the test commands. If a fix genuinely needs a change to authentication, the finding gives the billing and authentication owners something specific to discuss. They can decide whether to hand off that part of the work or approve a revised contract.

[Read the webhook contract in the integration test](https://github.com/niko0xdev/kov/blob/main/tests/vertical_slice_e2e.rs)

## I want to see the test fail first

Suppose the agent adds a retry test. It comes back green, but the two requests ran one after the other. I’d still want to know what happens when they race. For this kind of regression, I can ask Kov to run a `baseline_red` control. It applies the same protected test bundle to the base commit and to the candidate. On the base, the test has to reach the failure I asked for. On the candidate, it has to pass.

![The same protected retry test reaches the expected duplicate-charge assertion on the baseline and passes on the fixed candidate.](./kov-baseline-red.svg)

A broken build tells me nothing about duplicate charges. The control needs to recognise the relevant assertion, and the agent needs to work within a scope that keeps the test bundle protected. I’d spend that effort on a bug that can charge someone twice. For a one-line README change, I’d check the committed line and move on.

The integration test exercises the repair loop, too. Its first gate run sees the expected failure on the base and a failing candidate, so Kov returns `FIX_AND_RETRY`. The test commits a fix, checkpoints it, and runs the gates again. The candidate then passes, and the task proceeds to the independent review required by its policy. The reviewer gets a new result for the repair, with the earlier failure still part of the task record.

## A green run belongs to a commit

Now say the authentication pull request lands while the billing fix is waiting. The billing author rebases and gets a new commit. I’d want to know which revision was tested before treating the old result as evidence for the new one.

In Kov, `kov checkpoint --commit HEAD` records a candidate from a clean working tree. The verification subject includes the commit and tree IDs, plus the contract and policy digests. A replacement candidate has to produce its own evidence. That gives me a way to check which version passed, whether I’m reviewing at my desk or looking at the merge queue.

![Kov combines the approved contract and policy digests with the candidate commit and tree IDs to identify the subject of a receipt.](./kov-verification-subject.svg)

Once the required gates and any required review pass, `kov finish` writes `.kov/evidence.md` and `.kov/evidence.json`. I’d start with the Markdown report, compare the candidate with Git, and check the result against the requirement in the contract. The JSON is there for tools that need to read the same evidence.

There’s a simpler kind of handoff I care about, too. If I close one agent session and open another in the same worktree, the task is still in its SQLite store. I can attach the new session and run `kov next` to see whether it needs approval, a repair, or a report. I can move the work from Codex to Claude Code without asking the second agent to infer the agreement from a summary of the first chat.

[See how Kov binds evidence to a candidate](https://github.com/niko0xdev/kov/blob/main/docs/architecture/README.md)

<span id="my-first-run-ends-locally"></span>

## Where the team’s merge decision lives

I can run a task locally today and get `LOCAL_DONE` with an evidence report. On a shared repository I’d want another level of assurance. Code under review can run inside a candidate environment, while a trusted verifier handles authenticated approvals, trusted receipts, and the branch and merge-queue controls for the exact candidate. That verifier determines eligibility. The repository’s delivery automation acts on the result.

![Local verification can finish with LOCAL_DONE. A protected CI verifier evaluates approval, evidence, and repository controls before determining merge eligibility.](./kov-delivery.svg)

Kov ships a Rust CLI, host integrations, and a GitHub workflow example. The example needs a trusted verifier and repository-specific wiring before it can serve as a required merge check. Work assignment, cross-task scheduling, and resolving ownership disputes are open problems at the team scale I’m aiming for. Today I’d use separate task worktrees, let engineers own the decisions about overlapping scope, and start with a verifiable record for each handoff.

If I pilot this with a team, I’ll look at time spent waiting on review, how often people have to ask what was approved, and how often a changed candidate reaches the queue with stale evidence. Those measurements would tell me how much coordination work Kov is actually taking off people’s desks.

[Read what the GitHub integration requires](https://github.com/niko0xdev/kov/tree/main/integrations/github)

<span id="try-it-on-a-small-change"></span>

## Try one handoff first

The [README has an installer for Claude Code, Codex, Antigravity, and Pi](https://github.com/niko0xdev/kov#quick-setup). Here’s the Codex command for macOS ARM64 or Linux x86-64.

```bash
curl -fsSL https://github.com/niko0xdev/kov/releases/latest/download/setup.sh | bash -s -- codex
```

Start in a scratch Git repository with a baseline commit. Use the Kov skill in your chosen host and give it a deliberately small task.

> Use Kov for task DEMO-001. Plan a change that adds `Getting started with Kov` under the title in README.md. Allow edits only to README.md and require the exact line in the committed file. Use `local_only` and stop at `WAIT_APPROVAL`. Show me the checked contract before you edit the README.

Open a second terminal in the same worktree. Check what the agent actually proposed, then record your approval if you agree.

```sh
kov next --task DEMO-001 --json
kov contract show --task DEMO-001 --json
kov sign --task DEMO-001 --local --yes --json
```

Tell the agent you’ve approved the task. Ask it to commit the change, checkpoint `HEAD`, and run the gate. When Kov calls for finish, ask the agent for the candidate commit and evidence paths. Compare the report with `git log -1` and check for `LOCAL_DONE`. The [complete walkthrough](https://github.com/niko0xdev/kov/blob/main/docs/getting-started.md) includes the scratch repository setup and the manual CLI steps.

Then hand that worktree to a colleague or open it in another host. See if they can tell what was approved, what ran, and which change passed from the task and the evidence alone. If they have to come back to you for something, I’d like to know what they needed. [Tell me on GitHub](https://github.com/niko0xdev/kov/issues).
