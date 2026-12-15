import type { SiteContent } from './types';

/** English copy */
export const en: SiteContent = {
  meta: {
    title: "Texas's Garage",
    description:
      "Lin Jincheng's personal homepage. Freshman in the Technology Science Experimental Class at Nanjing University.",
  },

  brand: {
    name: "Texas's Garage",
    href: '/en/',
  },

  nav: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#awards' },
    { label: 'Work', href: '#work' },
    { label: 'Blog / Docs', href: '#docs' },
  ],

  langSwitchLabel: '中文',
  themeLabel: 'Dark mode',

  hero: {
    kicker: 'We thought we were searching for the universe,',
    titleHtml: 'in fact, it is we who are<br />how the universe thinks about itself.',
    cta: { label: 'Learn more', href: '#about' },
    image: { src: '/images/hero.jpg', alt: 'Starry sky' },
    socials: [
      { label: 'GitHub', icon: 'ri-github-fill', href: 'https://github.com/TexasLyn' },
      {
        label: 'Zhihu',
        icon: 'ri-zhihu-line',
        href: 'https://www.zhihu.com/people/sugarlin-61',
      },
      { label: 'WeChat', icon: 'ri-wechat-fill', href: '#footer' },
    ],
  },

  about: {
    titleHtml: 'Lin Jincheng<br />Technology Science Experimental Class, Nanjing University · Freshman',
    description:
      'Freshman in the Technology Science Experimental Class at Nanjing University, majoring in Intelligent Science and Technology.',
    cta: { label: 'Get in touch', href: '#footer' },
    avatar: { src: '/images/avatar.jpg', alt: 'Avatar of Lin Jincheng' },
    images: [
      { src: '/images/about-1.jpg', alt: 'Nanjing University' },
      { src: '/images/about-2.jpg', alt: 'Campus' },
    ],
  },

  awards: {
    title: 'Experience',
    facts: [
      { label: 'University', value: 'Nanjing University' },
      { label: 'Major', value: 'Intelligent Science and Technology' },
      { label: 'Year', value: 'Freshman · 2026 intake' },
      { label: 'City', value: 'Nanjing, Jiangsu' },
    ],
    // Add new entries like: { year: '2027', text: '...', result: 'First Prize' }
    items: [
      { year: '2023', text: 'Hangzhou Xuejun High School' },
      { year: '2026', text: 'Nanjing University · Gulou Campus', textBold: true, current: true },
      { year: '2027', text: 'Nanjing University · Suzhou Campus', future: true },
    ],
    timeline: [
      { year: '2008', station: 'Quzhou', latin: 'Railway Station' },
      { year: '2014', station: 'Hangzhou', latin: 'Railway Station' },
      { year: '2023', station: 'Hangzhou West', latin: 'Railway Station' },
      { year: '2026', station: 'Nanjing South', latin: 'Railway Station', current: true },
      { year: '2027', station: 'Suzhou', latin: 'Railway Station', future: true },
    ],
  },

  work: {
    title: 'Ongoing Work',
    items: [
      {
        title: 'People Around China',
        description:
          'Turns a class list into a graduation destination map. Multi-stage routes, overseas destinations, pinyin search — one offline HTML file.',
        image: '/images/work-graduation-map.jpg',
        href: 'https://github.com/TexasLyn/graduation-destination-map',
      },
      {
        title: 'Tide Volunteer',
        description:
          'A local workbench for Zhejiang gaokao applicants: six years of admission data, plan ranking, and PDF-based admission simulation.',
        image: '/images/work-gaokao-planner.jpg',
        href: 'https://github.com/TexasLyn/zhejiang-gaokao-planner',
      },
      {
        title: 'Slacking Off',
        // TODO: replace once there is a real one-liner (no guessing)
        description: '',
        image: '/images/work-moyu.jpg',
      },
    ],
  },

  blog: {
    title: 'Blog & Docs',
    readMore: 'Read more',
    backToList: 'Back to the list',
    outline: 'Outline',
    share: 'Share',
    previous: 'Previous',
    next: 'Next',
    writtenBy: 'Written by',
    copy: 'Copy',
    copied: 'Copied',
    copyLink: 'Copy link',
  },

  subscribe: {
    title: 'Subscribe on Zhihu & GitHub',
    description: 'Follow me on Zhihu and GitHub for the latest updates and project progress!',
    socials: [
      { label: 'GitHub', icon: 'ri-github-fill', href: 'https://github.com/TexasLyn' },
      {
        label: 'Zhihu',
        icon: 'ri-zhihu-fill',
        href: 'https://www.zhihu.com/people/sugarlin-61',
      },
    ],
  },

  footer: {
    contactTitle: 'Contact',
    contactHtml:
      'Email: <a href="mailto:SugarLin0405@outlook.com">SugarLin0405@outlook.com</a><br />' +
      'Alt: <a href="mailto:Texaslyn2026@gmail.com">Texaslyn2026@gmail.com</a><br />' +
      'Campus: <a href="mailto:261880347@smail.nju.edu.cn">261880347@smail.nju.edu.cn</a><br />' +
      '<span class="footer__muted">WeChat: Texas_Lin2025</span>',
    socials: [
      { label: 'GitHub', icon: 'ri-github-fill', href: 'https://github.com/TexasLyn' },
      {
        label: 'Zhihu',
        icon: 'ri-zhihu-fill',
        href: 'https://www.zhihu.com/people/sugarlin-61',
      },
    ],
    groups: [
      {
        title: 'About',
        links: [
          { label: 'About me', href: '#about' },
          { label: 'Blog & Docs', href: '#docs' },
          { label: 'GitHub', href: 'https://github.com/TexasLyn' },
          { label: 'Zhihu', href: 'https://www.zhihu.com/people/sugarlin-61' },
        ],
      },
      {
        title: 'Support',
        links: [{ label: 'FAQ', href: '#' }],
      },
    ],
  },

  spark: {
    metaTitle: "Texas's Spark",
    metaDescription: 'Texas’s Spark — a quiet, unified gateway to the models you already use.',
    eyebrow: "TEXAS'S SPARK",
    kicker: 'We thought we were searching for the universe,',
    titleHtml: 'in fact, it is we who are<br />how the universe thinks about itself.',
    subtitle: 'One quiet entry point to the models you already use.',
    actions: { console: 'Console', pricing: 'Model Square', api: 'API Access' },
    apiDialog: {
      title: 'API Access',
      baseLabel: 'API Base URL',
      hint: 'Create an API key in the console, then point your client at this base URL to call the connected models through an OpenAI-compatible API.',
      consoleLink: 'Create a key in Console',
      close: 'Close',
    },
    copy: 'Copy',
    copied: 'Copied',
    links: { home: 'Personal site', github: 'GitHub' },
  },
};
