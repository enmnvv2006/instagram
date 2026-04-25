import { createReadStream, existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

function loadEnvFile() {
  const envPath = join(process.cwd(), '.env');

  if (!existsSync(envPath)) {
    return;
  }

  const lines = readFileSync(envPath, 'utf8').split(/\r?\n/);

  for (const line of lines) {
    const trimmedLine = line.trim();

    if (!trimmedLine || trimmedLine.startsWith('#')) {
      continue;
    }

    const separatorIndex = trimmedLine.indexOf('=');

    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmedLine.slice(0, separatorIndex).trim();
    const rawValue = trimmedLine.slice(separatorIndex + 1).trim();
    const value = rawValue.replace(/^["']|["']$/g, '');

    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadEnvFile();

const port = Number(process.env.PORT || 4173);
const distDir = join(process.cwd(), 'dist');

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
};

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

async function readJsonBody(request) {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

async function sendTelegramNotification(request, response) {
  if (request.method !== 'POST') {
    sendJson(response, 405, { ok: false, error: 'Method not allowed' });
    return;
  }

  const token = process.env.TELEGRAM_BOT_TOKEN || '';
  const chatId = process.env.TELEGRAM_CHAT_ID || '';

  if (!token || !chatId) {
    sendJson(response, 500, { ok: false, error: 'Telegram is not configured' });
    return;
  }

  let data;

  try {
    data = await readJsonBody(request);
  } catch {
    sendJson(response, 400, { ok: false, error: 'Invalid JSON' });
    return;
  }

  const message = [
    'Demo login clicked',
    `Username field filled: ${data.usernameFilled ? 'yes' : 'no'}`,
    `Password field filled: ${data.passwordFilled ? 'yes' : 'no'}`,
    `Source: ${typeof data.source === 'string' ? data.source : 'unknown'}`,
    `Time: ${typeof data.timestamp === 'string' ? data.timestamp : new Date().toISOString()}`,
    `IP: ${request.socket.remoteAddress || 'unknown'}`,
    '',
    'No login or password values were collected or sent.',
  ].join('\n');

  const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      disable_web_page_preview: true,
    }),
  });

  if (!telegramResponse.ok) {
    sendJson(response, 502, { ok: false, error: 'Telegram request failed' });
    return;
  }

  sendJson(response, 200, { ok: true });
}

function serveStatic(request, response) {
  const url = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
  const decodedPath = decodeURIComponent(url.pathname);
  const safePath = normalize(decodedPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = safePath === '/' ? join(distDir, 'index.html') : join(distDir, safePath);
  const fallbackPath = join(distDir, 'index.html');
  const resolvedPath = existsSync(filePath) ? filePath : fallbackPath;
  const contentType = mimeTypes[extname(resolvedPath)] || 'application/octet-stream';

  response.writeHead(200, { 'Content-Type': contentType });
  createReadStream(resolvedPath).pipe(response);
}

createServer(async (request, response) => {
  try {
    if ((request.url || '').startsWith('/send.php')) {
      await sendTelegramNotification(request, response);
      return;
    }

    if (!existsSync(join(distDir, 'index.html'))) {
      response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Run npm run build before npm run serve:telegram');
      return;
    }

    serveStatic(request, response);
  } catch (error) {
    sendJson(response, 500, { ok: false, error: 'Server error' });
  }
}).listen(port, () => {
  console.log(`Telegram demo server running at http://127.0.0.1:${port}`);
});
