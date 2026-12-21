import { createServer, IncomingMessage, ServerResponse } from 'node:http';

const hostname = '127.0.0.1';
const port = 3000;

const server = createServer((req : IncomingMessage, res : ServerResponse) => {
    res.statusCode = 200;
    res.setHeader('Content-type', 'text/plain');
    res.end('Hello World');
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});
