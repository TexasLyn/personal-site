import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 正式站点域名（Cloudflare Pages 自定义域，部署在根路径）
export const SITE = 'https://texaslyn.xyz';

export default defineConfig({
  site: SITE,
  // 部署在 texaslyn.xyz 根路径；GitHub Pages 的 /personal-site 子路径部署已改为手动备用

  // 关掉遥测：否则 Astro 会往 ~/Library/Preferences/astro 写文件
  telemetry: false,
  integrations: [sitemap()],
  // 中文是默认语言（路径不带前缀），英文在 /en/ 下
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      transformers: [
        {
          // 支持 ```python title="文件名.py" 这种写法，
          // 把文件名挂到 <pre data-filename> 上，前端再渲染成代码块标题栏
          name: 'code-block-filename',
          pre(node) {
            const raw = this.options.meta?.__raw ?? '';
            const matched = raw.match(/title="([^"]+)"/);
            if (matched) {
              node.properties['data-filename'] = matched[1];
            }
          },
        },
      ],
    },
  },
});
