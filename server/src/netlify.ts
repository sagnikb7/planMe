import serverless from 'serverless-http';
import { createApp } from './app';
import { env } from './config/env';
import { ensureDatabaseConnected } from './config/database';
import logger from './utils/logger';

if (!env.cookieSecret) {
  throw new Error('COOKIE_SECRET is required in production');
}

const app = createApp({
  ...env,
  serveClient: false,
});

const serverlessHandler = serverless(app, {
  // Rewrite Netlify's internal function path prefix back to /api if present
  request: (req: { url?: string }) => {
    if (req.url && req.url.startsWith('/.netlify/functions/api')) {
      const stripped = req.url.slice('/.netlify/functions/api'.length);
      req.url = stripped.startsWith('/api') ? stripped : `/api${stripped.startsWith('/') ? '' : '/'}${stripped}`;
    }
  },
});

export async function handler(event: unknown, context: { callbackWaitsForEmptyEventLoop?: boolean }) {
  // Keep Lambda from hanging on open MongoDB sockets between warm invocations
  context.callbackWaitsForEmptyEventLoop = false;

  try {
    await ensureDatabaseConnected(env.mongoUri);
  } catch (err) {
    logger.error(
      { errorName: (err as Error).name, errorMessage: (err as Error).message },
      'Database connection failed in Netlify function',
    );
    return {
      statusCode: 503,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Database unavailable' }),
    };
  }

  return serverlessHandler(event as Record<string, unknown>, context as Record<string, unknown>);
}
