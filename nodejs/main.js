const http = require('http');
const httpProxy = require('http-proxy');

const servers = [
  { host: 'localhost', port: 9001 },
  { host: 'localhost', port: 9002 },
  { host: 'localhost', port: 9003 },
];

let current = 0; // Round-robin counter

const proxy = httpProxy.createProxyServer({});

const server = http.createServer((req, res) => {
  const target = servers[current];
  const targetUrl = `http://${target.host}:${target.port}`;
  console.log(`Forwarding request to: ${targetUrl}`);

  proxy.web(req, res, { target: targetUrl });
  current = (current + 1) % servers.length;
});

server.listen(8000, () => {
  console.log('Load Balancer running at http://localhost:8000');
});
