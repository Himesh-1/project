import http from "http";
import { Server } from "socket.io";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { PORT } from "./config/env.js";
import express from "express";
import path from "path"; // ✅ import path

connectDB();

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// Serve static uploads folder
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

io.on("connection", (socket) => {
  console.log("🔗 New client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected:", socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
