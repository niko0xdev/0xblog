---
slug: kov-a-receipt-for-ai-written-code
title: "I wanted a receipt for AI-written code"
description: "Kov is a small Rust CLI that checks a coding agent’s Git commit against a task contract you approved."
authors: [niko]
tags: [ai-agent, coding-agent, evaluation]
---

Imagine asking an agent to fix a payment webhook that occasionally charges someone twice. It changes the billing handler and tells you the tests passed. When you open the diff, there’s an edit to the authentication middleware too. Now you’re trying to remember whether that edit was part of the plan.

I built Kov because I wanted that agreement written down before the agent opened an editor. I can review the scope and checks up front, then look up the commit and the result when the work comes back. The agent can still work in Claude Code, Codex, Antigravity, or Pi.

<!-- truncate -->

![A human-approved agreement and a commit from the coding agent enter Kov, which checks the candidate and records the results.](./kov-roles.svg)

## What I agree to before the first edit

For the webhook, “fix duplicate payments” leaves a lot of room. Two identical deliveries arriving at the same time should create one transaction. That gives me something I can test. I’d let the agent change the billing code and keep authentication outside its scope. The integration test in Kov’s repo makes that same distinction.

- **Required behaviour** – two concurrent deliveries create one transaction.
- **Allowed path** – `internal/billing/**`
- **Forbidden path** – `internal/auth/**`

Kov checks the task contract and gives it a digest. I review that version before recording approval. When the agent brings back a commit, Kov checks the diff against the approved scope and runs the commands the contract calls for. An edit to a forbidden path can stop the run before the test commands execute.

[Read the webhook contract in the integration test](https://github.com/niko0xdev/kov/blob/main/tests/vertical_slice_e2e.rs)

## I want to see the test fail first

A green run can come from a test that exercises the wrong path. For a regression like the duplicate charge, I want to know that the test would have caught the old bug. Kov can run a `baseline_red` control when the contract calls for one. It applies the same protected test bundle to the base commit and the candidate, looking for the configured failure on the base and a pass on the candidate.

![The same protected retry test reaches the expected duplicate-charge assertion on the baseline and passes on the fixed candidate.](./kov-baseline-red.svg)

*The baseline run is looking for a specific failure. A timeout or a broken build invalidates that control.*

That adds work. I have to pick a test with a failure I can identify and keep its bundle outside the paths the agent may change. I’d spend that effort on a double-charge bug. For a one-line docs fix, I’d usually pick a single check on the committed file.

## A green run belongs to a commit

It’s easy to amend a commit after seeing a pass. Once another commit becomes the candidate, I want to see a result for that version. In Kov, `kov checkpoint --commit HEAD` records the candidate from a clean working tree. Kov combines the commit and tree IDs with the contract and policy digests to identify what the run was about.

![Kov combines the approved contract and policy digests with the candidate commit and tree IDs to identify the subject of a receipt.](./kov-verification-subject.svg)

*Change the commit and the next gate run has a different subject, even when the contract is unchanged.*

Once the required checks and any required review have passed, `kov finish` writes `.kov/evidence.md` for a human and `.kov/evidence.json` for a tool. The workspace keeps state in SQLite. I can open the same worktree from a new agent session and ask `kov next` what’s allowed, with the approval and findings still on disk.

[See how Kov binds evidence to a candidate](https://github.com/niko0xdev/kov/blob/main/docs/architecture/README.md)

## My first run ends locally

I’d try `local_only` on a scratch repository first. A successful finish gives me `LOCAL_DONE` and a report I can inspect. I can then decide how much of that workflow is worth keeping for day-to-day changes.

![Local verification can finish with LOCAL_DONE. A protected CI verifier evaluates approval, evidence, and repository controls before determining merge eligibility.](./kov-delivery.svg)

For a protected merge, the verifier needs authenticated approval and trusted evidence for the exact candidate, along with the branch and merge-queue controls your policy requires. The GitHub workflow in the repo is a starting point. It requires a separately wired verifier and trusted inputs before it can issue that decision.

[Read what the GitHub integration requires](https://github.com/niko0xdev/kov/tree/main/integrations/github)

## Try it on a small change

The [README has an installer for each supported agent](https://github.com/niko0xdev/kov#quick-setup). Here’s the Codex command for macOS ARM64 or Linux x86-64.

```bash
curl -fsSL https://github.com/niko0xdev/kov/releases/latest/download/setup.sh | bash -s -- codex
```

The [scratch-repository walkthrough](https://github.com/niko0xdev/kov/blob/main/docs/getting-started.md) has a small task you can do without wiring CI. Have the agent add a line to a README, check that line in the commit, and open the report. I’m interested in whether the report gives you what you’d want to see before signing off. If something’s missing, [tell me on GitHub](https://github.com/niko0xdev/kov/issues).
