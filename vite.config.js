import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function localApiPlugin() {
  const routes = {
    '/api/portfolio': () => import('./api/portfolio.js'),
    '/api/photo': () => import('./api/photo.js'),
    '/api/resume': () => import('./api/resume.js'),
    '/api/admin/session': () => import('./api/admin/session.js'),
    '/api/admin/login': () => import('./api/admin/login.js'),
    '/api/admin/logout': () => import('./api/admin/logout.js'),
    '/api/admin/update': () => import('./api/admin/update.js'),
  };

  return {
    name: 'local-vercel-api',
    configureServer(server) {
      const env = loadEnv('development', process.cwd(), '');
      for (const [k, v] of Object.entries(env)) {
        if (process.env[k] === undefined) {
          process.env[k] = v;
        }
      }

      server.middlewares.use(async (req, res, next) => {
        const pathname = (req.url || '').split('?')[0];
        const loader = routes[pathname];
        if (!loader) {
          return next();
        }
        try {
          const mod = await loader();
          await mod.default(req, res);
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err?.message || 'Internal server error' }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApiPlugin()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    chunkSizeWarningLimit: 1600,
  },
});
