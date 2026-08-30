const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Simple admin password for the current private DJ Control area.
// Later this should be replaced by database accounts and hashed passwords.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "alligatoah";

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "DJ BREEZE" });
});

app.post("/api/admin/login", (req, res) => {
  const password = String(req.body?.password || "");
  if (password === ADMIN_PASSWORD) {
    return res.json({ ok: true });
  }
  res.status(401).json({ ok: false, error: "Falsches Passwort" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`DJ BREEZE läuft auf Port ${PORT}`);
});