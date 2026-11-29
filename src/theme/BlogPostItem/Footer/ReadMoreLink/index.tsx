import Link from '@docusaurus/Link';
import type {Props} from '@theme/BlogPostItem/Footer/ReadMoreLink';

export default function ReadMoreLink({blogPostTitle, ...linkProps}: Props) {
  return <Link {...linkProps}>Read the full article: {blogPostTitle}</Link>;
}
