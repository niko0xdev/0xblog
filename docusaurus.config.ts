import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

import { themeBootstrap } from "./src/styles/theme-bootstrap";

const config: Config = {
  title: "Niko Blog",
  tagline: "Engineering notes on applied AI, JavaScript, and distributed systems",
  favicon: "favicon-96x96.png",

  // Set the production url of your site here
  url: "https://blog.0xniko.space",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",
  trailingSlash: true,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "niko0xdev", // Usually your GitHub org/user name.
  projectName: "0xblog", // Usually your repo name.

  headTags: [
    { tagName: "script", attributes: {}, innerHTML: themeBootstrap },
    { tagName: "link", attributes: { rel: "apple-touch-icon", href: "/apple-touch-icon.png" } },
  ],

  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "@docusaurus/preset-classic",
      {
        docs: false,
        gtag: {
          trackingID: "G-8J84G37YMT",
          anonymizeIP: true,
        },
        blog: {
          routeBasePath: "/",
          blogTitle: "Niko Blog",
          blogDescription: "Engineering notes by Niko on applied AI, JavaScript, and distributed systems.",
          blogSidebarTitle: "Recent posts",
          blogSidebarCount: 3,
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    image: "img/social.png",
    navbar: {
      title: "0xNIKO",
      items: [
        { href: "https://0xniko.space/", label: "Portfolio", position: "left", target: "_self" },
        { to: "/archive/", label: "Archive", position: "left" },
        { to: "/tags/", label: "Topics", position: "left" },
        {
          href: "https://github.com/niko0xdev",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Feeds",
          items: [
            {
              label: "RSS",
              href: "https://blog.0xniko.space/rss.xml",
            },
            {
              label: "ATOM",
              href: "https://blog.0xniko.space/atom.xml",
            },
          ],
        },
        {
          title: "Community",
          items: [
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/duyluongphung/",
            },
            {
              label: "Twitter",
              href: "https://x.com/nikoderdev",
            },
          ],
        },
        {
          title: "More",
          items: [
            {
              label: "GitHub",
              href: "https://github.com/niko0xdev/0xblog",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Niko Blog.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    mermaid: {
      theme: { light: "neutral", dark: "forest" },
    },
  } satisfies Preset.ThemeConfig,

  markdown: {
    hooks: { onBrokenMarkdownLinks: "throw" },
    mermaid: true,
  },

  themes: ["@docusaurus/theme-mermaid"],
};

export default config;
