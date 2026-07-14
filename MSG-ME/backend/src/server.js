const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const chatRoutes = require('./routes/chatRoutes');

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST'],
  credentials: true
}));
app.use(express.json());
app.use('/api', chatRoutes);

const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

const activeUsers = new Set();

io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);

  socket.on('join_chat', (username) => {
    if (!username) return;
    socket.username = username;
    activeUsers.add(username);
    io.emit('online_users_update', Array.from(activeUsers));
    socket.emit('online_users_update', Array.from(activeUsers));
  });

  socket.on('broadcast_message', (messageData) => {
    socket.broadcast.emit('receive_message', messageData);
  });

  socket.on('typing_status_change', (data) => {
    socket.broadcast.emit('user_typing_update', data);
  });

  socket.on('disconnect', () => {
    if (socket.username) {
      activeUsers.delete(socket.username);
      io.emit('online_users_update', Array.from(activeUsers));
    }
    console.log('Socket disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Vedaz backend active on port ${PORT}`);
});
