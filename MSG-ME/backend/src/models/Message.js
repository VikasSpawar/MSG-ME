const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'Username is required']
    },
    text: {
      type: String,
      required: [true, 'Message text is required']
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Message', MessageSchema);
