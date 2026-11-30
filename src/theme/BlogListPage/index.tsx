import React from 'react';
import Link from '@docusaurus/Link';
import {PageMetadata} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import type {Props} from '@theme/BlogListPage';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import BlogListPaginator from '@theme/BlogListPaginator';
import SearchMetadata from '@theme/SearchMetadata';

const formatDate = new Intl.DateTimeFormat('en', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

export default function BlogListPage(props: Props) {
  const {metadata, items} = props;
  const firstPage = metadata.permalink === '/';
  const suffix = firstPage ? '' : ` – Page ${metadata.page}`;

  return (
    <Layout>
      <PageMetadata title={`Engineering Blog${suffix}`} description={`${metadata.blogDescription}${firstPage ? '' : ` Page ${metadata.page} of the article index.`}`} />
      <SearchMetadata tag="blog_posts_list" />
      <BlogListPageStructuredData {...props} />
      <main className="nk-blog-index">
        <header className="nk-blog-hero">
          <h1>Engineering Blog{suffix}</h1>
          <p>{metadata.blogDescription}</p>
          <div className="nk-index-links">
            <Link to="/tags/">Browse topics</Link>
            <Link to="/archive/">Archive</Link>
            <a href="/rss.xml">RSS</a>
          </div>
        </header>

        <ol className="nk-post-list">
          {items.map(({content: {metadata: post}}) => (
            <li key={post.permalink}>
              <article className="nk-index-entry">
                <p className="nk-entry-meta">
                  <time dateTime={new Date(post.date).toISOString()}>{formatDate.format(new Date(post.date))}</time>
                  {post.readingTime != null && <span>{Math.ceil(post.readingTime)} min read</span>}
                </p>
                <div className="nk-entry-content">
                  <h2><Link to={post.permalink}>{post.title}</Link></h2>
                  <p>{post.description}</p>
                  <ul className="nk-entry-tags" aria-label="Topics">
                    {post.tags.slice(0, 3).map((tag) => (
                      <li key={tag.permalink}><Link to={tag.permalink}>{tag.label}</Link></li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>
        <BlogListPaginator metadata={metadata} />
      </main>
    </Layout>
  );
}
