const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.warn('MONGO_URI is not set. Database persistence is disabled.');
    return;
  }

  try {
    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    global.DB_CONNECTED = true;
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    global.DB_CONNECTED = false;
    console.error(`Database connection failure: ${error.message}`);
    console.warn('Continuing in fallback in-memory mode for chat history.');
  }
};

module.exports = connectDB;
