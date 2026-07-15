require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { createServer } = require("http");
const { Server } = require("socket.io");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const httpServer = createServer(app);
const allowedOrigin = process.env.CLIENT_URL || "http://localhost:5173";
const io = new Server(httpServer, { cors: { origin: allowedOrigin, methods: ["GET", "POST", "PUT", "DELETE"] } });

app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ message: "API is running" }));
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes(io));

io.on("connection", (socket) => {
  socket.on("join-user-room", (userId) => socket.join(`user:${userId}`));
});

const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI)
  .then(() => httpServer.listen(port, () => console.log(`Server running on port ${port}`)))
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
