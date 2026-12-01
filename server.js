"use strict";

const path = require("path");
const express = require("express");
const { transform } = require("./ai");
const sample = require("./data/sample.json");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/sample", (_req, res) => {
  res.json(sample);
});

app.post("/api/transform", async (req, res) => {
  try {
    const input =
      req.body && Object.keys(req.body).length > 0 ? req.body : sample;
    const output = await transform(input);
    res.json(output);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || "Transform failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}`);
});
