// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'From ROS 2 Fundamentals to Autonomous Humanoid Systems',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://your-org.github.io',
  baseUrl: '/Robotic-book/',

  organizationName: 'your-org',
  projectName: 'Robotic-book',

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl:
            'https://github.com/your-org/Robotic-book/tree/master/book-frontend/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Physical AI & Humanoid Robotics',
        logo: {
          alt: 'Physical AI Textbook Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Textbook',
          },
          {
            href: 'https://github.com/your-org/Robotic-book',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Textbook',
            items: [
              {
                label: 'Introduction',
                to: '/docs/intro',
              },
              {
                label: 'Module 1: ROS 2',
                to: '/docs/category/module-1-the-robotic-nervous-system-ros-2',
              },
              {
                label: 'Module 2: Simulation',
                to: '/docs/category/module-2-the-digital-twin-gazebo--unity',
              },
            ],
          },
          {
            title: 'Advanced Modules',
            items: [
              {
                label: 'Module 3: NVIDIA Isaac',
                to: '/docs/category/module-3-the-ai-robot-brain-nvidia-isaac',
              },
              {
                label: 'Module 4: VLA & Capstone',
                to: '/docs/category/module-4-vision-language-action--autonomous-humanoid',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/your-org/Robotic-book',
              },
            ],
          },
        ],
        copyright: `Copyright \u00A9 ${new Date().getFullYear()} Physical AI & Humanoid Robotics Textbook. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'python', 'yaml', 'json'],
      },
    }),
};

export default config;
