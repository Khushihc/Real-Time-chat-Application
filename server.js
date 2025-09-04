const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const  bodyParser = require("body-parser");

// Routes
const authRoutes = require("./routes/authRoutes");
const messageRoutes = require("./routes/messageRoutes");
const db = require("./db");

const app = express();
const server = http.createServer(app);

// ✅ Middleware
app.use(cors());
app.use(express.json()); // <---- this is key
app.use(bodyParser.urlencoded({ extended: true })); // handle form submissions too
app.use(bodyParser.json()); // handle JSON
app.use(bodyParser.urlencoded({ extended: true })); 

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

// ✅ Serve static frontend
app.use(express.static(path.join(__dirname, "public")));

// ✅ Socket.IO (Chat Rooms)
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  console.log("🔌 A user connected:", socket.id);

  // Join room
  socket.on("join_room", (room) => {
    socket.join(room);
    console.log(`📥 User ${socket.id} joined room ${room}`);
  });

  // Send + Broadcast message
  socket.on("send_message", (data) => {
    console.log("📩 Message received:", data);
    io.to(data.room).emit("receive_message", data);
  });

  // Disconnect
  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

// ✅ Start Server
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
