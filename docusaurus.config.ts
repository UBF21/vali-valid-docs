import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Vali-Valid',
  tagline: 'Schema validation for TypeScript — React, Vue, Svelte, Angular & 6 server frameworks',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://vali-valid-docs.netlify.app',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'UBF21', // Usually your GitHub org/user name.
  projectName: 'vali-valid-docs', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // No "edit this page" — not a community-edited wiki.
          editUrl: undefined,
          // docs/superpowers/ holds planning docs (specs/plans), not site content.
          exclude: ['superpowers/**'],
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        // Index both locales' docs content (blog is disabled site-wide).
        language: ['en', 'es'],
        indexDocs: true,
        indexBlog: false,
        indexPages: false,
      },
    ],
  ],

  themeConfig: {
    // Vali-Valid branded social card
    image: 'img/social-card.png',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Vali-Valid',
      logo: {alt: 'Vali-Valid logo', src: 'img/logo.png'},
      items: [
        {to: '/docs/getting-started', label: 'Docs', position: 'left'},
        {to: '/docs/examples', label: 'Examples', position: 'left'},
        {
          href: 'https://www.npmjs.com/package/vali-valid',
          label: 'npm',
          position: 'right',
        },
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {label: 'Getting Started', to: '/docs/getting-started'},
            {label: 'Core', to: '/docs/core/guides/quickstart'},
            {label: 'React', to: '/docs/adapters/react/guides/quickstart'},
            {label: 'Vue', to: '/docs/adapters/vue/guides/quickstart'},
            {label: 'Svelte', to: '/docs/adapters/svelte/guides/quickstart'},
            {label: 'Angular', to: '/docs/adapters/angular/guides/quickstart'},
          ],
        },
        {
          title: 'Packages',
          items: [
            {label: 'vali-valid', href: 'https://www.npmjs.com/package/vali-valid'},
            {label: 'vali-valid-react', href: 'https://www.npmjs.com/package/vali-valid-react'},
            {label: 'vali-valid-vue', href: 'https://www.npmjs.com/package/vali-valid-vue'},
            {label: 'vali-valid-svelte', href: 'https://www.npmjs.com/package/vali-valid-svelte'},
            {label: 'vali-valid-angular', href: 'https://www.npmjs.com/package/vali-valid-angular'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Vali-Valid.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
