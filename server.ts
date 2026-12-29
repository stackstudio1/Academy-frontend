import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { apiRouter } from './src/server/routes';
import { db } from './src/server/db';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = parseInt(process.env.PORT || '3000', 10);
  const isProd = process.env.NODE_ENV === 'production';

  // Middlewares
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(cookieParser());

  // Mount API endpoints
  app.use('/api', apiRouter);

  // Dynamic robots.txt
  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain');
    res.send(
      `User-agent: *\nDisallow: /admin\nDisallow: /admin/*\nDisallow: /api/admin/*\nAllow: /\n\nSitemap: https://mindwash.ai/sitemap.xml\n`
    );
  });

  // Dynamic sitemap.xml
  app.get('/sitemap.xml', (_req, res) => {
    const baseUrl = 'https://mindwash.ai';
    const staticRoutes = [
      '',
      '/about',
      '/programmes',
      '/corporate-training',
      '/college-training',
      '/workshops',
      '/learning-paths',
      '/projects',
      '/resources',
      '/contact',
      '/sign-in',
      '/privacy',
      '/terms'
    ];

    const programmes = db.getProgrammes({ publishedOnly: true });
    const workshops = db.getWorkshops({ publishedOnly: true });
    const resources = db.getResources({ publishedOnly: true });

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    // Static pages
    for (const r of staticRoutes) {
      xml += `  <url>\n    <loc>${baseUrl}${r}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${r === '' ? '1.0' : '0.8'}</priority>\n  </url>\n`;
    }

    // Programme detail pages
    for (const p of programmes) {
      xml += `  <url>\n    <loc>${baseUrl}/programmes/${p.slug}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>\n`;
    }

    // Workshop detail pages
    for (const w of workshops) {
      xml += `  <url>\n    <loc>${baseUrl}/workshops/${w.slug}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
    }

    // Resource articles
    for (const a of resources) {
      xml += `  <url>\n    <loc>${baseUrl}/resources/${a.slug}</loc>\n    <lastmod>${a.publishedDate}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
    }

    xml += `</urlset>`;
    res.type('application/xml');
    res.send(xml);
  });

  if (!isProd) {
    // Development mode: attach Vite dev server middleware
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    // Production mode: serve built assets from dist
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath, { index: false }));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    } else {
      console.warn('Production mode enabled but dist folder does not exist yet. Run `npm run build`.');
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MindWash AI Academy server running on http://0.0.0.0:${PORT} [${isProd ? 'production' : 'development'}]`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
