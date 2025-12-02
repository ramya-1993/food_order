const mongoose = require("mongoose");
require('dotenv').config();

// Prefer using an environment variable for the full connection string.
// Set MONGO_URI in a `.env` file at the backend root or in your environment.
const DEFAULT_URI = "mongodb+srv://nithisa04_db_user:<db_password>@cluster0.njvzojp.mongodb.net/?appName=Cluster0";
const uri = process.env.MONGO_URI || DEFAULT_URI;

async function connectToDB() {
  if (!process.env.MONGO_URI) {
    console.warn("Warning: MONGO_URI not set. Using placeholder URI — connection will likely fail until you set MONGO_URI.");
  }
  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err.message || err);
    throw err;
  }
}

module.exports = connectToDB;


