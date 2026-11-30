import React from 'react';
import Head from '@docusaurus/Head';
import {useBlogPostStructuredData} from '@docusaurus/plugin-content-blog/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function BlogPostStructuredData() {
  const data = useBlogPostStructuredData();
  const {siteConfig} = useDocusaurusContext();
  const url = data.url;
  const canonical = typeof url === 'string' && siteConfig.trailingSlash
    ? `${url.replace(/\/$/, '')}/`
    : url;

  return (
    <Head>
      <script type="application/ld+json">
        {JSON.stringify({...data, '@id': canonical, url: canonical, mainEntityOfPage: canonical}).replace(/</g, '\\u003c')}
      </script>
    </Head>
  );
}
