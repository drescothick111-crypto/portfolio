const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const port = 3000;
const publicFiles = new Map([
  ["/", "index.html"],
  ["/index.html", "index.html"],
  ["/favicon.svg", "favicon.svg"],
]);
const contentTypes = new Map([
  ["index.html", "text/html; charset=utf-8"],
  ["favicon.svg", "image/svg+xml"],
]);

const server = http.createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end();
    return;
  }

  const pathname = new URL(request.url, "http://localhost").pathname;
  const fileName = publicFiles.get(pathname);
  if (!fileName) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  fs.readFile(path.join(__dirname, fileName), (error, content) => {
    if (error) {
      console.error(`Unable to read ${fileName}:`, error);
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Unable to load page");
      return;
    }

    response.writeHead(200, {
      "Content-Type": contentTypes.get(fileName),
      "Content-Length": content.length,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store",
    });
    response.end(request.method === "HEAD" ? undefined : content);
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Portfolio available at http://localhost:${port}`);
});
