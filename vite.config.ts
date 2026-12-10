import tailwindcssPostcss from '@tailwindcss/postcss';
import legacy from '@vitejs/plugin-legacy';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import postcssPresetEnv from 'postcss-preset-env';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer, defineConfig, type Plugin } from 'vite';

const LEGACY_BROWSERS = [
  'chrome >= 61',
  'safari >= 12',
  'ios_saf >= 12',
  'firefox >= 60',
  'edge >= 79',
  'android >= 6',
  'samsung >= 9',
];

function ssrPrerenderAndInlineCss(): Plugin {
  let isBuild = false;
  let outDir = 'dist';

  return {
    name: 'ssr-prerender-and-inline-css',
    enforce: 'post',
    configResolved(config) {
      isBuild = config.command === 'build';
      outDir = config.build.outDir || 'dist';
    },
    async closeBundle() {
      if (!isBuild) return;

      const distDir = path.resolve(__dirname, outDir);
      const htmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(htmlPath)) return;

      let html = fs.readFileSync(htmlPath, 'utf8');

      // 1. Pre-render App HTML into <div id="root"></div> for instant sub-1s FCP & LCP
      const ssrServer = await createServer({
        configFile: false,
        root: __dirname,
        appType: 'custom',
        logLevel: 'silent',
        plugins: [react()],
        optimizeDeps: { noDiscovery: true },
        server: { middlewareMode: true, hmr: false, ws: false },
      });

      try {
        const mod = await ssrServer.ssrLoadModule('/src/App.tsx');
        const App = mod.default;
        const appHtml = renderToString(React.createElement(App));
        html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
      } finally {
        await ssrServer.close();
      }

      // 2. Inline built stylesheet to eliminate render-blocking CSS round-trip
      const cssLinkRegex = /<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/i;
      const cssMatch = html.match(cssLinkRegex);
      if (cssMatch) {
        const cssRelPath = cssMatch[1].replace(/^\//, '');
        const cssFilePath = path.join(distDir, cssRelPath);
        if (fs.existsSync(cssFilePath)) {
          const cssContent = fs.readFileSync(cssFilePath, 'utf8');
          html = html.replace(cssMatch[0], `<style>${cssContent}</style>`);
        }
      }

      fs.writeFileSync(htmlPath, html, 'utf8');
    },
  };
}

export default defineConfig(({ command }) => {
  const isBuild = command === 'build';

  return {
    define: {
      'process.env.NODE_ENV': JSON.stringify(isBuild ? 'production' : 'development'),
    },
    plugins: [
      react(),
      legacy({
        targets: LEGACY_BROWSERS,
        modernPolyfills: false,
      }),
      ssrPrerenderAndInlineCss(),
    ],
    css: {
      postcss: {
        plugins: [
          tailwindcssPostcss(),
          postcssPresetEnv({
            stage: 1,
            browsers: LEGACY_BROWSERS,
            features: {
              'cascade-layers': true,
              'oklab-function': true,
              'color-mix': true,
              'logical-properties-and-values': true,
              'color-functional-notation': true,
              'custom-properties': false,
            },
            autoprefixer: {
              flexbox: 'no-2009',
            },
          }),
        ],
      },
    },
    build: {
      minify: 'terser',
      cssMinify: true,
      cssTarget: 'chrome61',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify - file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
