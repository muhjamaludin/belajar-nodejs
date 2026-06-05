import http from "http";
import path from "path";
import fs from "fs";

http
  .createServer(function (request, response) {
    const urlObj = new URL(request.url, `http://${request.headers.host}`);
    const uri = urlObj.pathname;
    const filename = path.join(process.cwd(), uri);

    if (!fs.existsSync(filename)) {
      response.writeHead(404, { "content-type": "text/plain" });
      response.end("404 Not Found\n");
      return;
    }

    const stats = fs.statSync(filename);

    if (stats.isDirectory()) {
      // Generate directory listing
      fs.readdir(filename, (err, files) => {
        if (err) {
          response.writeHead(500, { "content-type": "text/plain" });
          response.end("Error reading directory\n");
          return;
        }

        const listing = files
          .map((file) => {
            const filePath = path.join(filename, file);
            const isDir = fs.statSync(filePath).isDirectory();
            return `<li><a href="${file}${isDir ? "/" : ""}">${file}${isDir ? "/" : ""}</a></li>`;
          })
          .join("");

        response.writeHead(200, { "content-type": "text/html" });
        response.end(listing);
      });
      return;
    }

    fs.readFile(filename, function (err, file) {
      if (err) {
        response.writeHead(500, { "content-type": "text/plain" });
        response.end(err + "\n");
        return;
      }

      response.writeHead(200);
      response.end(file);
    });
  })
  .listen(8080);

console.log("Server running at http://localhost:8080/");
