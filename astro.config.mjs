// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: update if a custom domain is configured later (also in public/robots.txt and public/admin/config.yml).
const SITE = 'https://gdanskcurlingclub.github.io';

/**
 * The dev server does not serve public/admin/index.html at /admin/ (hosting providers do),
 * so rewrite it locally to make the admin panel reachable at http://localhost:4321/admin/.
 * @type {import('astro').AstroIntegration}
 */
const adminInDev = {
  name: 'admin-in-dev',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/admin' || req.url === '/admin/') req.url = '/admin/index.html';
        next();
      });
    },
  },
};

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [
    adminInDev,
    sitemap({
      // The admin panel should not be indexed by Google.
      filter: (page) => !page.includes('/admin'),
    }),
  ],
});
