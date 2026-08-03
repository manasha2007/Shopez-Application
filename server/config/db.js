const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const connStr = process.env.MONGO_URI || 'mongodb://localhost:27017/shopez_db';

    const conn = await mongoose.connect(connStr, {
      serverSelectionTimeoutMS: 15000,
      tls: true,
    });
    console.log(`[ShopEZ DB] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[ShopEZ DB Warning] MongoDB Connection Failed: ${error.message}. Running in memory fallback mode.`);
  }
};

module.exports = connectDB;
