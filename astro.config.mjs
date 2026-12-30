import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://aporix.github.io',
  integrations: [
    starlight({
      title: 'Aporix',
      disable404Route: true,
      description: 'Real-time AI, inference, systems programming and network protocols.',
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'English',
          lang: 'en',
        },
        'zh-cn': {
          label: '简体中文',
          lang: 'zh-CN',
        },
      },
      logo: {
        src: './src/assets/logo.svg',
        alt: 'Aporix',
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/aporix',
        },
      ],
      customCss: ['./src/styles/custom.css'],
      components: {
        Footer: './src/components/FooterWithComments.astro',
      },
      sidebar: [
        { label: 'Home', translations: { 'zh-CN': '首页' }, slug: 'index' },
        { label: 'About and collaboration', translations: { 'zh-CN': '关于与合作' }, slug: 'about' },
        {
          label: 'Experiments and code',
          translations: { 'zh-CN': '实验与代码' },
          items: ['projects', 'projects/code2wav', 'projects/replay', 'systems/cpp-coroutines'],
        },
        {
          label: 'Engineering notes',
          translations: { 'zh-CN': '工程笔记' },
          items: ['notes', 'inference-systems', 'ai-infrastructure', 'agents', 'systems', 'protocols'],
        },
        {
          label: 'Essays',
          translations: { 'zh-CN': '随笔' },
          items: ['engineering-philosophy', 'notes/why-aporix', 'writing-system'],
        },
      ],
    }),
  ],
});
