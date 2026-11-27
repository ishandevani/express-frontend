const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;
const BACKEND_URL = process.env.BACKEND_URL || "http://0.0.0.0:5000";

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Proxy /api/user requests from the frontend to the Flask backend
app.get("/api/user", async (req, res) => {
  try {
    const response = await fetch(`${BACKEND_URL}/api/user`);
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(502).json({ error: "Failed to connect to Flask backend" });
  }
});

app.post("/api/user", async (req, res) => {
  try {
    const response = await fetch(`${BACKEND_URL}/api/user`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(502).json({ error: "Failed to connect to Flask backend" });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Express frontend running at http://localhost:${PORT}`);
});
