// Minimal zero-dependency static server for Railway.
// Railway sets process.env.PORT; we must bind to it on 0.0.0.0.
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const html = fs.readFileSync(path.join(__dirname, "index.html"));

http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html); // single-page app: serve index.html for every route
}).listen(PORT, "0.0.0.0", () => {
  console.log("Trekronersporet running on port " + PORT);
});
