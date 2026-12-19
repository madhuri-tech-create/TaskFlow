const mongoose = require('mongoose');

/** Connects to MongoDB using MONGODB_URI. Exits with a clear message on failure. */
async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI is missing. Copy server/.env.example to server/.env and set it.');
    process.exit(1);
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
    console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    console.error('Is MongoDB running (local) or is your Atlas URI/IP allow-list correct?');
    process.exit(1);
  }
}

module.exports = connectDB;
