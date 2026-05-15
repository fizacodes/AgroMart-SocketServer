const { createServer } = require("http");
const { Server } = require("socket.io");

const httpServer = createServer();

const io = new Server(httpServer, {
  cors: {
    origin: "*", // later restrict this
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join room (conversation)
  socket.on("join_conversation", (conversationId) => {
    socket.join(conversationId);
  });

  // Send message
  socket.on("send_message", (data) => {
    const { conversationId, message } = data;

    // Send to all users in that room
    io.to(conversationId).emit("receive_message", message);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

httpServer.listen(5000, () => {
  console.log("Socket server running on port 5000");
});