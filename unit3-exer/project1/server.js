const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>This is the home page</h1>");
});

server.listen(8000, () => {
    console.log("Server is running on http://localhost:8000");
});