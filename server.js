import http from "http";
import fs from "fs/promises"
import url from "url"
import path from "path"

// Fallback to 5000 if process.env.PORT is undefined
const PORT = process.env.PORT || 5000; 

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer(async (req, res) => {
  try {
    if(req.method === 'GET'){
      let filePath;
      if (req.url === "/") {
        filePath = path.join(__dirname, "public", "home.html")
      } else if (req.url === "/about") {
        filePath = path.join(__dirname, "public", "about.html")
      } else {
        filePath = path.join(__dirname, "public", "404.html")
      }
      const data = await fs.readFile(filePath);
      res.setHeader('Content-Type', 'text/html');
      res.write(data);
      res.end();
    } else {
      res.writeHead(405, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: `Method ${req.method} not allowed` }));
    }
  } catch (error) {
    if (!res.writableEnded) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Internal Server Error");
    }
  }
})

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});