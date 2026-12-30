import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://chethan.pactviz.in').replace(
  /\/+$/,
  ''
);

function seoSiteUrlPlugin(): Plugin {
  const replaceUrl = (content: string) => content.replaceAll('__SITE_URL__', SITE_URL);

  return {
    name: 'seo-site-url-replace',
    transformIndexHtml(html) {
      return replaceUrl(html);
    },
    closeBundle() {
      const targets = [
        'dist/robots.txt',
        'dist/sitemap.xml',
        'dist/images-sitemap.xml',
        'dist/llms.txt',
        'dist/llms-full.txt',
        'dist/.well-known/security.txt',
      ];
      for (const rel of targets) {
        const full = path.resolve(process.cwd(), rel);
        if (fs.existsSync(full)) {
          const text = fs.readFileSync(full, 'utf8');
          fs.writeFileSync(full, replaceUrl(text), 'utf8');
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), seoSiteUrlPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
