const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("NodeJS Server Running Successfully");
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

const command = process.argv[2];

if (command === "test") {
    console.log("Test script executed successfully.");
}

if (command === "hello") {
    console.log("Hello NodeJS!");
}

if (command === "welcome") {
    console.log("Welcome to NodeJS Assignment!");
}