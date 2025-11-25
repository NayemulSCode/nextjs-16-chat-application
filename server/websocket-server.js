// const { Server } = require("socket.io");
import { Server } from "socket.io";

const io = new Server(4000, {
  cors: {
    origin: "*",
  },
});

// Track connected users
const connectedUsers = new Map();

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);
  // Add user to connected users
  connectedUsers.set(socket.id, {
    id: socket.id,
    connectedAt: Date.now(),
  });

  // Broadcast updated user list
  const broadcastUserList = () => {
    // All connected clients including the sender when a new user connects
    io.emit("user-list", Array.from(connectedUsers.keys()));
  };
  broadcastUserList();

  socket.on("message", (data) => {
    console.log("Received message:", data);
    // Broadcast the message with the original ID
    io.emit("message", {
      id: data.id,
      text: data.text,
      sender: socket.id,
    });
  });
  // All users EXCEPT the sender will receive typing indicators socket.broadcast.emit
  socket.on("start-typing", () => {
    socket.broadcast.emit("start-typing", socket.id);
  });

  socket.on("stop-typing", () => {
    socket.broadcast.emit("stop-typing", socket.id);
  });
  // handle reactions
  socket.on("reaction", (data) => {
    // Broadcast reaction to all clients
    io.emit("reaction", data);
  });
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    connectedUsers.delete(socket.id);
    broadcastUserList();
  });
});

console.log("WebSocket server running on ws://localhost:4000");
