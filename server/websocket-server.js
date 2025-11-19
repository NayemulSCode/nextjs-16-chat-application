// const { Server } = require("socket.io");
import { Server } from "socket.io";

const io = new Server(4000, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("message", (data) => {
    console.log("Received message:", data);
    // Broadcast the message with the original ID
    io.emit("message", {
      id: data.id,
      text: data.text,
      sender: socket.id,
    });
  });
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

console.log("WebSocket server running on ws://localhost:4000");
