const Message = require('../models/Message');

let fallbackMessages = [];

const useFallback = () => !global.DB_CONNECTED;

exports.getChatHistory = async (req, res) => {
  if (useFallback()) {
    return res.status(200).json(fallbackMessages);
  }

  try {
    const history = await Message.find().sort({ createdAt: 1 });
    return res.status(200).json(history);
  } catch (error) {
    console.error('Failed to fetch chat history:', error);
    return res.status(500).json({ error: 'Failed to read chat history' });
  }
};

exports.sendMessage = async (req, res) => {
  const { username, text } = req.body;
  if (!username || !text) {
    return res.status(400).json({ error: 'Username and text are required.' });
  }

  if (useFallback()) {
    const savedMessage = {
      _id: `${Date.now()}`,
      username,
      text,
      createdAt: new Date().toISOString()
    };

    fallbackMessages.push(savedMessage);
    return res.status(201).json(savedMessage);
  }

  try {
    const savedMessage = await Message.create({ username, text });
    return res.status(201).json(savedMessage);
  } catch (error) {
    console.error('Failed to save message:', error);
    return res.status(500).json({ error: 'Failed to send message' });
  }
};
