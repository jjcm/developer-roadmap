// Production server: Astro SSR handler behind Express with gzip compression.
// The @astrojs/node standalone server serves all text assets uncompressed,
// which roughly quadruples critical-path bytes (HTML + CSS + JS).
// Run with: node server.mjs (after astro build)
import { constants as zlibConstants } from 'node:zlib';
import express from 'express';
import compression from 'compression';
import { handler as ssrHandler } from './dist/server/entry.mjs';

const app = express();
app.use(
  compression({
    // Prefer brotli (~15-20% smaller than gzip on text) at a quality that
    // is still cheap enough to run per-request.
    enforceEncoding: 'br',
    brotli: {
      params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 5 },
    },
  }),
);
app.use(
  '/',
  // Same cache policy as the standalone adapter: hashed /_astro/ assets are
  // immutable, everything else revalidates (max-age=0 + ETag).
  express.static('dist/client', {
    maxAge: 0,
    setHeaders(res, path) {
      if (path.includes('/_astro/')) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
    },
  }),
);
app.use(ssrHandler);

const host = process.env.HOST || '127.0.0.1';
const port = parseInt(process.env.PORT || '3000', 10);
app.listen(port, host, () => {
  console.log(`roadmap.sh server listening on http://${host}:${port}`);
});
