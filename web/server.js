const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const port = process.env.PORT || 8080;
const types = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript",
    ".jpg": "image/jpeg",
    ".png": "image/png"
};

http.createServer((req, res) => {
    let urlPath = decodeURIComponent(req.url.split("?")[0]);
    if (urlPath === "/" || urlPath === "/web") {
        urlPath = "/web/";
    }
    if (urlPath.endsWith("/")) {
        urlPath += "index.html";
    }

    const file = path.resolve(root, "." + urlPath);
    if (!file.startsWith(root)) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
    }

    fs.readFile(file, (error, data) => {
        if (error) {
            res.writeHead(404);
            res.end("Not found");
            return;
        }

        res.writeHead(200, { "Content-Type": types[path.extname(file)] || "text/plain" });
        res.end(data);
    });
}).listen(port, "127.0.0.1", () => {
    console.log(`ATM Simulator web app: http://localhost:${port}/web/`);
});
