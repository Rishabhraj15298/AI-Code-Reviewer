import express from "express";
import cors from "cors";
import aiRoutes from "./routes/ai.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// AI Routes
app.use("/api/ai", aiRoutes);

export default app;
