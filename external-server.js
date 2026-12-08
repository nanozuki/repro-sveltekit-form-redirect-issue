// A slow "provider" on another origin, so the old page stays on screen while the browser waits for it.
import { createServer } from 'node:http';

createServer((_req, res) => {
  setTimeout(() => {
    res.writeHead(200, { 'content-type': 'text/html' });
    res.end('<h1>External site</h1>');
  }, 3000);
}).listen(4174, '127.0.0.1');
