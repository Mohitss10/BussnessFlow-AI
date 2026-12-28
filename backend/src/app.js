import express from 'express';
import { corsMiddleware } from './config/cors.js';
import apiRouter from './routes/index.js';
import { notFoundMiddleware } from './middleware/notFoundMiddleware.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';

export function createApp({ setupFrontend } = {}) {
  const app = express();

  app.set('trust proxy', 1);
  app.use(corsMiddleware);
  app.use(express.json({ limit: '1mb' }));

  app.use('/api', apiRouter);
  app.use('/api', notFoundMiddleware);

  if (typeof setupFrontend === 'function') {
    setupFrontend(app);
  }

  app.use(errorMiddleware);

  return app;
}
