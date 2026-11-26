// Application Constants & Configuration
export const APP_CONFIG = {
  name: 'React + Vite + Tailwind CSS Project',
  shortName: 'ReactViteApp',
  version: '1.0.0',
  description: 'Scalable and Production-Ready Folder Structure',
  author: 'Santosh & Deepali',
};

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'structure', label: 'Folder Structure' },
  { id: 'components', label: 'Components Showcase' },
  { id: 'guidelines', label: 'Architecture Rules' },
];

export const FOLDER_STRUCTURE_DATA = [
  {
    name: 'public/',
    type: 'folder',
    desc: 'Static assets served directly without bundling (favicon, robots.txt)',
    children: [
      { name: 'favicon.svg', type: 'file', desc: 'Browser favicon icon' },
    ],
  },
  {
    name: 'src/',
    type: 'folder',
    desc: 'Main application source code',
    children: [
      {
        name: 'assets/',
        type: 'folder',
        desc: 'Static assets processed by Vite bundler (images, icons, svgs)',
      },
      {
        name: 'components/',
        type: 'folder',
        desc: 'Reusable UI components across the application',
        children: [
          {
            name: 'common/',
            type: 'folder',
            desc: 'Primitive UI components (Button, Card, Badge, Modal, Input)',
          },
          {
            name: 'layout/',
            type: 'folder',
            desc: 'Layout wrappers & structures (Navbar, Footer, Sidebar, Layout)',
          },
        ],
      },
      {
        name: 'constants/',
        type: 'folder',
        desc: 'App-wide constant variables, config objects, and enums',
      },
      {
        name: 'context/',
        type: 'folder',
        desc: 'React Context providers for global state (Theme, Auth, Cart, etc.)',
      },
      {
        name: 'hooks/',
        type: 'folder',
        desc: 'Custom reusable React hooks (useLocalStorage, useToggle, useDebounce)',
      },
      {
        name: 'pages/',
        type: 'folder',
        desc: 'Page-level / View components representing routes (Home, About, Dashboard)',
      },
      {
        name: 'services/',
        type: 'folder',
        desc: 'API clients, HTTP request abstractions (Axios/Fetch), and data services',
      },
      {
        name: 'styles/',
        type: 'folder',
        desc: 'Global stylesheets, Tailwind CSS directives, typography, and themes',
      },
      {
        name: 'utils/',
        type: 'folder',
        desc: 'Pure utility/helper functions (formatters, validators, calculations)',
      },
      { name: 'App.jsx', type: 'file', desc: 'Root component with layouts & views' },
      { name: 'main.jsx', type: 'file', desc: 'Application entry point mounting React root' },
    ],
  },
  { name: 'index.html', type: 'file', desc: 'Main HTML entry file for Vite' },
  { name: 'vite.config.js', type: 'file', desc: 'Vite configuration with plugins & path aliases' },
  { name: 'jsconfig.json', type: 'file', desc: 'Path alias configuration for `@/*` imports' },
  { name: 'package.json', type: 'file', desc: 'Project dependencies and scripts' },
  { name: 'README.md', type: 'file', desc: 'Complete documentation for the project' },
];
