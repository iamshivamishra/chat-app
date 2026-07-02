const Message = require("../models/Message");

const socketHandler = (io) => {
  io.on("connection", (socket) => {
    console.log("🔌 User connected:", socket.id);

    // Client apna naam bhejta hai connect hote hi
    socket.on("join", (name) => {
      socket.userName = name;
      console.log(`${name} joined the chat`);
    });

    // Naya message aane par
    socket.on("sendMessage", async ({ sender, text }) => {
      try {
        const message = await Message.create({ sender, text });

        // Sab connected clients ko broadcast karo
        io.emit("receiveMessage", {
          _id: message._id,
          sender: message.sender,
          text: message.text,
          timestamp: message.timestamp,
        });
      } catch (err) {
        console.error("Message save error:", err);
      }
    });

    socket.on("disconnect", () => {
      console.log("❌ User disconnected:", socket.id);
    });
  });
};

module.exports = socketHandler;