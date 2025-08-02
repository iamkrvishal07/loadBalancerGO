// server.js
const http = require('http');

const port = process.env.PORT || 9001;
const serverName = {
  9001: 'Server 1',
  9002: 'Server 2',
  9003: 'Server 3',
}[port] || 'Unknown Server';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`Hello from ${serverName}\n`);
});

server.listen(port, () => {
  console.log(`${serverName} running on port ${port}`);
});



// $env:PORT="9001"; node server.js
// $env:PORT="9002"; node server.js
// $env:PORT="9003"; node server.js
// node main.js
