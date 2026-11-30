import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';

export default function Root({children}: {children: ReactNode}) {
  const {siteConfig} = useDocusaurusContext();
  const {pathname} = useLocation();
  const origin = siteConfig.url;
  const authorPage = pathname.match(/^\/authors\/niko\/(?:authors|page)\/(\d+)\/?$/);
  const fallbackDescription = ({
    '/authors/': 'Meet the author of Niko Blog, an engineering publication on applied AI, JavaScript, and distributed systems.',
    '/authors/niko/': 'Articles by Niko, a software engineer writing about applied AI, JavaScript, and distributed systems.',
    '/tags/': 'Browse engineering articles by topic, from retrieval-augmented generation and JavaScript to observability.',
    '/archive/': 'Browse the engineering blog archive by publication year.',
  } as Record<string, string>)[pathname] || (authorPage ? `Articles by Niko on applied AI and software engineering, page ${authorPage[1]}.` : undefined);

  return (
    <>
      {children}
      <Head>
        <meta name="twitter:card" content="summary_large_image" />
        {fallbackDescription && <meta name="description" content={fallbackDescription} />}
        {fallbackDescription && <meta property="og:description" content={fallbackDescription} />}
        {authorPage && <title>{`Articles by Niko – Page ${authorPage[1]} | Niko Blog`}</title>}
        {pathname === '/' && (
          <script type="application/ld+json">{JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': `${origin}/#website`,
            url: `${origin}/`,
            name: siteConfig.title,
            publisher: {'@id': 'https://0xniko.space/#person'},
          })}</script>
        )}
      </Head>
    </>
  );
}
