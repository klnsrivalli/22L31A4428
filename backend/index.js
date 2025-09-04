const express = require("express");
const cors = require("cors");
const shortid = require("shortid");

const app = express();
app.use(cors());
app.use(express.json());

const urls = {}; // In-memory store for shortened URLs

// Endpoint to create a short URL
app.post("/shorten", (req, res) => {
  const { longUrl, validity, customCode } = req.body;
  const code = customCode || shortid.generate();
  const expiresAt = Date.now() + Number(validity) * 60000; // validity in minutes

  urls[code] = { longUrl, expiresAt };
  res.json({ shortUrl: `http://localhost:3000/${code}` });
});

// Redirect to original URL if still valid
app.get("/:code", (req, res) => {
  const { code } = req.params;
  const entry = urls[code];
  if (entry) {
    if (Date.now() < entry.expiresAt) {
      return res.redirect(entry.longUrl);
    } else {
      delete urls[code]; // Remove expired URL
    }
  }
  res.status(404).send("URL expired or not found");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
