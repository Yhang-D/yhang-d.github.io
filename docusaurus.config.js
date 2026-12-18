import {themes as prismThemes} from 'prism-react-renderer';
import {GlobExcludeDefault} from '@docusaurus/utils';
import siteSections from './src/siteSections.js';

const siteTitle = 'Yhang-D';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: siteTitle,
  favicon: 'img/avatar.jpg',
  future: {v4: true},
  url: 'https://yhang-d.github.io',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'zh-CN',
    locales: ['zh-CN'],
  },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'notes',
          sidebarPath: './sidebars.js',
          exclude: [...GlobExcludeDefault, 'tutorial-basics/**', 'tutorial-extras/**'],
        },
        blog: {
          blogTitle: '文章',
          blogDescription: '文章',
          blogSidebarTitle: '近期文章',
          showReadingTime: true,
          feedOptions: {type: ['rss', 'atom']},
          exclude: [
            ...GlobExcludeDefault,
            '2019-05-28-first-blog-post.mdx',
            '2019-05-29-long-blog-post.mdx',
            '2021-08-01-mdx-blog-post.mdx',
            '2021-08-26-welcome/**',
          ],
        },
        pages: {
          exclude: [...GlobExcludeDefault, 'markdown-page.mdx'],
        },
        theme: {customCss: './src/css/custom.css'},
      },
    ],
  ],
  themeConfig: {
    image: 'img/avatar.jpg',
    colorMode: {defaultMode: 'dark', disableSwitch: true, respectPrefersColorScheme: false},
    navbar: {
      title: siteTitle,
      logo: {alt: '', src: 'img/avatar.jpg'},
      items: siteSections.map((section) => ({...section, position: 'right'})),
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
