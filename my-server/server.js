// server.js
const express = require("express");
const app = express();
const PORT = 3000;

// Serve static files from "public" folder
app.use(express.static("public"));

// Default route
app.get("/", (req, res) => {
  res.send("<h1>🚀 Hello, Bhavesh! Your server is running on port 3000!</h1>");
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
