const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html'
    });

    res.end(`
        <html>
            <head>
                <title>My First DevOps App</title>
            </head>
            <body>
                <h1>Hello from my first containerized application!</h1>
                <p>Built with Node.js and Docker.</p>
                <p>Week 2 of my DevOps Engineering journey.</p>
            </body>
        </html>
    `);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
