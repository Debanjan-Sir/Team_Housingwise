// config/db.js
const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    console.error('The server will start but database operations will fail.');
    console.error('Make sure MongoDB is running and MONGODB_URI is correct in .env');
    // Do not exit — let the server start so API health-check still works
  }
};

module.exports = connectDB;
