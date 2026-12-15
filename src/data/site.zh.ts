import type { SiteContent } from './types';

/** 中文版文案 */
export const zh: SiteContent = {
  meta: {
    title: "Texas's Garage",
    description: '林锦承 (Lin Jincheng) 的个人主页。南京大学技术科学实验班，大一。',
  },

  brand: {
    name: "Texas's Garage",
    href: '/',
  },

  nav: [
    { label: '首页', href: '#home' },
    { label: '介绍', href: '#about' },
    { label: '经历', href: '#awards' },
    { label: '工作', href: '#work' },
    { label: '文档 / 博客', href: '#docs' },
  ],

  langSwitchLabel: 'English',
  themeLabel: '深色模式',

  hero: {
    kicker: '我们以为自己在寻找宇宙，',
    titleHtml: '其实，我们才是<br />宇宙思考自己的方式。',
    cta: { label: '了解更多', href: '#about' },
    image: { src: '/images/hero.jpg', alt: '星空' },
    socials: [
      { label: 'GitHub', icon: 'ri-github-fill', href: 'https://github.com/TexasLyn' },
      {
        label: '知乎',
        icon: 'ri-zhihu-line',
        href: 'https://www.zhihu.com/people/sugarlin-61',
      },
      { label: '微信', icon: 'ri-wechat-fill', href: '#footer' },
    ],
  },

  about: {
    titleHtml: '林锦承, Lin Jincheng<br />南京大学技术科学实验班 · 大一',
    description: '现就读于南京大学技术科学实验班，方向为智能科学与技术，大一。',
    cta: { label: '立即联系我！', href: '#footer' },
    avatar: { src: '/images/avatar.jpg', alt: '林锦承的头像' },
    images: [
      { src: '/images/about-1.jpg', alt: '南京大学' },
      { src: '/images/about-2.jpg', alt: '校园' },
    ],
  },

  awards: {
    title: '经历',
    facts: [
      { label: '学校', value: '南京大学' },
      { label: '方向', value: '智能科学与技术' },
      { label: '年级', value: '大一 · 2026 级' },
      { label: '城市', value: '江苏南京' },
    ],
    // 之后有新奖项就往这里加：{ year: '2027', text: 'xxx', result: '一等奖' }
    items: [
      { year: '2023', text: '杭州学军中学 入学' },
      { year: '2026', text: '南京大学 鼓楼校区', textBold: true, current: true },
      { year: '2027', text: '南京大学 苏州校区', future: true },
    ],
    timeline: [
      { year: '2008', station: '衢州站', latin: 'Quzhou Railway Station' },
      { year: '2014', station: '杭州站', latin: 'Hangzhou Railway Station' },
      { year: '2023', station: '杭州西站', latin: 'Hangzhou West Railway Station' },
      { year: '2026', station: '南京南站', latin: 'Nanjing South Railway Station', current: true },
      { year: '2027', station: '苏州站', latin: 'Suzhou Railway Station', future: true },
    ],
  },

  work: {
    title: '正在进行的工作',
    items: [
      {
        title: '蹭饭图 · 开源版',
        description:
          '把一份名单变成一张毕业去向地图。多阶段路线、出境目的地、拼音搜索，离线单文件双击即用。',
        image: '/images/work-graduation-map.jpg',
        href: 'https://github.com/TexasLyn/graduation-destination-map',
      },
      {
        title: '潮汐志愿',
        description:
          '浙江考生的本地志愿工作台：六年官方投档线查询、方案排序、梯度体检，用志愿表 PDF 模拟录取。',
        image: '/images/work-gaokao-planner.jpg',
        href: 'https://github.com/TexasLyn/zhejiang-gaokao-planner',
      },
      {
        title: '摸鱼',
        // TODO: 等想好一句话说明再补上（不编造）
        description: '',
        image: '/images/work-moyu.jpg',
      },
    ],
  },

  blog: {
    title: '文档与博客 (Blog & Docs)',
    readMore: '阅读全文',
    backToList: '返回文章列表',
    outline: '目录',
    share: '分享',
    previous: '上一篇',
    next: '下一篇',
    writtenBy: '作者',
    copy: '复制',
    copied: '已复制',
    copyLink: '复制链接',
  },

  subscribe: {
    title: '订阅我的知乎和GitHub',
    description: '订阅我的知乎和GitHub，获取最新动态和项目进展！',
    socials: [
      { label: 'GitHub', icon: 'ri-github-fill', href: 'https://github.com/TexasLyn' },
      {
        label: '知乎',
        icon: 'ri-zhihu-fill',
        href: 'https://www.zhihu.com/people/sugarlin-61',
      },
    ],
  },

  footer: {
    contactTitle: '联系方式',
    contactHtml:
      '邮箱: <a href="mailto:SugarLin0405@outlook.com">SugarLin0405@outlook.com</a><br />' +
      '备用: <a href="mailto:Texaslyn2026@gmail.com">Texaslyn2026@gmail.com</a><br />' +
      '校园: <a href="mailto:261880347@smail.nju.edu.cn">261880347@smail.nju.edu.cn</a><br />' +
      '<span class="footer__muted">微信: Texas_Lin2025</span>',
    socials: [
      { label: 'GitHub', icon: 'ri-github-fill', href: 'https://github.com/TexasLyn' },
      {
        label: '知乎',
        icon: 'ri-zhihu-fill',
        href: 'https://www.zhihu.com/people/sugarlin-61',
      },
    ],
    groups: [
      {
        title: '关于',
        links: [
          { label: '关于我', href: '#about' },
          { label: '技术文档与博客', href: '#docs' },
          { label: 'GitHub', href: 'https://github.com/TexasLyn' },
          { label: '知乎', href: 'https://www.zhihu.com/people/sugarlin-61' },
        ],
      },
      {
        title: '支持',
        // TODO: 有仓库之后换成 issues 地址
        links: [{ label: '常见问题', href: '#' }],
      },
    ],
  },

  spark: {
    metaTitle: "Texas's Spark",
    metaDescription: 'Texas’s Spark — 简洁统一的 AI 模型网关入口。',
    eyebrow: "TEXAS'S SPARK",
    kicker: '我们以为自己在寻找宇宙，',
    titleHtml: '其实，我们才是<br />宇宙思考自己的方式。',
    subtitle: '一个入口，连接你已在使用的模型。',
    actions: { console: '进入控制台', pricing: '模型广场', api: 'API 接入' },
    apiDialog: {
      title: 'API 接入',
      baseLabel: 'API Base URL',
      hint: '在控制台创建 API 密钥后，将 Base URL 指向这里，即可用 OpenAI 兼容接口调用已接入的模型。',
      consoleLink: '去控制台创建密钥',
      close: '关闭',
    },
    copy: '复制',
    copied: '已复制',
    links: { home: '个人主页', github: 'GitHub' },
  },
};
