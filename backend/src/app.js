import express from "express";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import cors from "cors";

// creates app instance of express
const app = express();

app.use(cors());

// middleware
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

// temporary test route
app.get("/", (req, res) => {
  res.send("API is running");
});

export default app;
