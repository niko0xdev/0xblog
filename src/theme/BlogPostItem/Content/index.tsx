import React from 'react';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import Original from '@theme-original/BlogPostItem/Content';
import type {Props} from '@theme/BlogPostItem/Content';
import TOCInline from '@theme/TOCInline';

export default function BlogPostContent(props: Props) {
  const {isBlogPostPage, frontMatter, toc} = useBlogPost();
  return (
    <>
      {isBlogPostPage && !frontMatter.hide_table_of_contents && toc.length > 0 && (
        <details className="nk-mobile-toc">
          <summary>On this page</summary>
          <TOCInline toc={toc} minHeadingLevel={frontMatter.toc_min_heading_level} maxHeadingLevel={frontMatter.toc_max_heading_level} />
        </details>
      )}
      <Original {...props} />
    </>
  );
}
