import express from "express";

const app = express();

// middleware
app.use(express.json());

// temporary test route

app.get("/", (req, res) => {
  res.send("API is running");
});

export default app;
