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
        {
          label: 'Start',
          translations: { 'zh-CN': '开始' },
          items: [
            { label: 'Home', translations: { 'zh-CN': '首页' }, slug: 'index' },
            { label: 'About and collaboration', translations: { 'zh-CN': '关于与合作' }, slug: 'about' },
            { label: 'Question index', translations: { 'zh-CN': '问题索引' }, slug: 'notes/writing-backlog' },
          ],
        },
        {
          label: 'Projects',
          translations: { 'zh-CN': '项目' },
          items: [{ autogenerate: { directory: 'projects' } }],
        },
        {
          label: 'AI Systems',
          translations: { 'zh-CN': 'AI 系统' },
          items: [
            { label: 'AI Infrastructure', translations: { 'zh-CN': 'AI 基础设施' }, slug: 'ai-infrastructure' },
            { label: 'Inference Systems', translations: { 'zh-CN': '推理系统' }, slug: 'inference-systems' },
          ],
        },
        {
          label: 'Systems',
          translations: { 'zh-CN': '系统编程' },
          items: [{ autogenerate: { directory: 'systems' } }],
        },
        {
          label: 'Protocols',
          translations: { 'zh-CN': '网络协议' },
          items: [{ autogenerate: { directory: 'protocols' } }],
        },
        {
          label: 'Agent engineering',
          translations: { 'zh-CN': 'Agent 工程' },
          items: [{ autogenerate: { directory: 'agents' } }],
        },
        {
          label: 'Notes',
          translations: { 'zh-CN': '笔记' },
          items: [{ autogenerate: { directory: 'notes' } }],
        },
        {
          label: 'Engineering Philosophy',
          translations: { 'zh-CN': '工程哲学' },
          items: [{ label: 'Engineering judgment', translations: { 'zh-CN': '工程判断' }, slug: 'engineering-philosophy' },
            { label: 'Writing notes', translations: { 'zh-CN': '写作方法' }, slug: 'writing-system' }],
        },
      ],
    }),
  ],
});
