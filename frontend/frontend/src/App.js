import React, { useState } from "react";
import { TextField, Button, Box, Paper, Typography, Link } from "@mui/material";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [shortenedURLs, setShortenedURLs] = useState([]);

  const handleShorten = async () => {
    if (!longUrl || !validity) {
      alert("Please enter both URL and validity.");
      return;
    }

    const response = await fetch("http://localhost:5000/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ longUrl, validity, customCode }),
    });

    const data = await response.json();
    setShortenedURLs((prev) => [
      ...prev,
      {
        shortUrl: data.shortUrl,
        originalUrl: longUrl,
        validity,
        createdAt: new Date().toLocaleString(),
      },
    ]);

    setLongUrl("");
    setValidity("");
    setCustomCode("");
  };

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", p: 3 }}>
      <Typography variant="h4" gutterBottom>
        URL Shortener
      </Typography>

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 2 }}>
        <TextField
          label="Long URL"
          variant="outlined"
          fullWidth
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
        />
        <TextField
          label="Validity (mins)"
          variant="outlined"
          type="number"
          sx={{ width: 160 }}
          value={validity}
          onChange={(e) => setValidity(e.target.value)}
        />
        <TextField
          label="Custom Shortcode (optional)"
          variant="outlined"
          sx={{ width: 200 }}
          value={customCode}
          onChange={(e) => setCustomCode(e.target.value)}
        />
      </Box>

      <Button variant="contained" onClick={handleShorten}>
        Shorten
      </Button>

      <Box sx={{ mt: 4 }}>
        {shortenedURLs.map(({ shortUrl, originalUrl, validity, createdAt }, idx) => (
          <Paper key={idx} sx={{ p: 2, mb: 2 }} elevation={3}>
            <Typography>
              <strong>Short URL:</strong>{" "}
              <Link href={shortUrl} target="_blank" rel="noopener">
                {shortUrl}
              </Link>
            </Typography>
            <Typography>
              <strong>Original URL:</strong> {originalUrl}
            </Typography>
            <Typography>
              <strong>Valid for:</strong> {validity} minutes
            </Typography>
            <Typography>
              <strong>Created:</strong> {createdAt}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}

export default App;

