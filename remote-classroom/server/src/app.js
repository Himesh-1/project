import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import classRoutes from "./routes/classRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/classes", classRoutes);

export default app;
