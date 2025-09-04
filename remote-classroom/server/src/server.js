import http from "http";
import { Server } from "socket.io";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { PORT } from "./config/env.js";

connectDB();

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("🔗 New client connected:", socket.id);
  socket.on("disconnect", () => console.log("❌ Client disconnected"));
});

server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
