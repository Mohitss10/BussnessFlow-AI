import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { createApp } from './app.js';
import { env, FRONTEND_DIR, FRONTEND_DIST_DIR } from './config/env.js';

async function startServer() {
  let viteMiddleware = null;

  if (env.serveFrontend && !env.isProduction && fs.existsSync(FRONTEND_DIR)) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      root: FRONTEND_DIR,
      configFile: path.join(FRONTEND_DIR, 'vite.config.js'),
      server: { middlewareMode: true },
      appType: 'spa',
    });
    viteMiddleware = vite.middlewares;
  }

  const app = createApp({
    setupFrontend: env.serveFrontend
      ? (expressApp) => {
          if (viteMiddleware) {
            expressApp.use(viteMiddleware);
          } else if (fs.existsSync(FRONTEND_DIST_DIR)) {
            expressApp.use(express.static(FRONTEND_DIST_DIR));
            expressApp.use((req, res, next) => {
              if (req.path.startsWith('/api')) {
                next();
                return;
              }
              res.sendFile(path.join(FRONTEND_DIST_DIR, 'index.html'));
            });
          }
        }
      : undefined,
  });

  app.listen(env.port, '0.0.0.0', () => {
    const mode = env.serveFrontend ? 'full-stack' : 'api-only';
    console.log(`BusinessFlow AI backend (${mode}) running on http://0.0.0.0:${env.port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start backend server:', err);
  process.exit(1);
});
