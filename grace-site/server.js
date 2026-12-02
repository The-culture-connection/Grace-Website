const path = require("path");
const express = require("express");
const compression = require("compression");

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, "public");

app.disable("x-powered-by");
app.use(compression());

// Health check for Railway
app.get("/health", (_req, res) => res.json({ ok: true }));

// Static files; "extensions" lets /mechanical serve mechanical.html
app.use(
  express.static(PUBLIC, {
    extensions: ["html"],
    maxAge: "7d",
    setHeaders(res, filePath) {
      if (filePath.endsWith(".html")) res.setHeader("Cache-Control", "no-cache");
    },
  })
);

// 404
app.use((_req, res) => res.status(404).sendFile(path.join(PUBLIC, "404.html")));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Site running on port ${PORT}`);
});
