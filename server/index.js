import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const serverDir = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(serverDir, '..', 'dist');
const indexPath = resolve(distDir, 'index.html');
const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || '127.0.0.1';

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function getContentType(filePath) {
  return mimeTypes[extname(filePath).toLowerCase()] ?? 'application/octet-stream';
}

function getCacheControl(filePath, pathname) {
  if (filePath === indexPath) {
    return 'no-cache';
  }

  if (pathname.startsWith('/assets/')) {
    return 'public, max-age=31536000, immutable';
  }

  return 'public, max-age=3600';
}

function sendText(res, method, statusCode, text) {
  res.writeHead(statusCode, {
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(text),
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
  });

  if (method === 'HEAD') {
    res.end();
    return;
  }

  res.end(text);
}

function sendFile(res, method, filePath, fileStats, cacheControl) {
  res.writeHead(200, {
    'Cache-Control': cacheControl,
    'Content-Length': fileStats.size,
    'Content-Type': getContentType(filePath),
    'X-Content-Type-Options': 'nosniff',
  });

  if (method === 'HEAD') {
    res.end();
    return;
  }

  const stream = createReadStream(filePath);

  stream.on('error', () => {
    res.destroy();
  });

  stream.pipe(res);
}

async function findFile(pathname) {
  const relativePath = pathname.replace(/^\/+/, '');
  const filePath = resolve(distDir, relativePath || 'index.html');

  if (filePath !== distDir && !filePath.startsWith(`${distDir}${sep}`)) {
    return null;
  }

  try {
    const fileStats = await stat(filePath);

    if (fileStats.isFile()) {
      return { filePath, fileStats };
    }
  } catch {
    return null;
  }

  return null;
}

async function handleRequest(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    sendText(res, req.method, 405, 'Method Not Allowed');
    return;
  }

  let pathname;

  try {
    const requestUrl = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
    pathname = decodeURIComponent(requestUrl.pathname);
  } catch {
    sendText(res, req.method, 400, 'Bad Request');
    return;
  }

  const file = await findFile(pathname);

  if (file) {
    sendFile(
      res,
      req.method,
      file.filePath,
      file.fileStats,
      getCacheControl(file.filePath, pathname),
    );
    return;
  }

  const isStaticRequest = pathname.startsWith('/assets/') || extname(pathname) !== '';

  if (isStaticRequest) {
    sendText(res, req.method, 404, 'Not Found');
    return;
  }

  try {
    const indexStats = await stat(indexPath);

    sendFile(res, req.method, indexPath, indexStats, 'no-cache');
  } catch {
    sendText(res, req.method, 503, 'Build not found. Run "npm run build" first.');
  }
}

const server = createServer((req, res) => {
  handleRequest(req, res).catch(() => {
    if (!res.headersSent) {
      sendText(res, req.method, 500, 'Internal Server Error');
      return;
    }

    res.destroy();
  });
});

server.on('error', (error) => {
  console.error(error);
  process.exit(1);
});

server.listen(port, host, () => {
  console.log(`Production server is running at http://${host}:${port}`);
});
