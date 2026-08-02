const mongoose = require("mongoose");
const dns = require("dns");

try {
  dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);
} catch (e) {}

const ATLAS_DIRECT_URL = "mongodb://binomopatel1234_db_user:EgIUULDUArPhDD6W@easeevents-shard-00-00.qiqzwdi.mongodb.net:27017,easeevents-shard-00-01.qiqzwdi.mongodb.net:27017,easeevents-shard-00-02.qiqzwdi.mongodb.net:27017/easeevents?ssl=true&authSource=admin&retryWrites=true&w=majority";
const LOCAL_MONGO_URL = "mongodb://127.0.0.1:27017/easeevents";

async function ConnectTODB() {
  const url = process.env.MONGO_URL || LOCAL_MONGO_URL;
  try {
    await mongoose.connect(url, { serverSelectionTimeoutMS: 4000 });
    console.log("connected to DB via primary MONGO_URL");
    return;
  } catch (err) {
    console.warn("Primary MongoDB connection failed:", err.message);
  }

  try {
    console.log("Attempting direct Atlas shard connection...");
    await mongoose.connect(ATLAS_DIRECT_URL, { serverSelectionTimeoutMS: 4000 });
    console.log("connected to DB via direct Atlas connection");
    return;
  } catch (err) {
    console.warn("Direct Atlas connection failed:", err.message);
  }

  try {
    console.log("Attempting local MongoDB connection...");
    await mongoose.connect(LOCAL_MONGO_URL, { serverSelectionTimeoutMS: 4000 });
    console.log("connected to local MongoDB");
    return;
  } catch (err) {
    console.warn("Local MongoDB connection failed:", err.message);
  }

  try {
    console.log("Attempting in-memory MongoDB fallback server...");
    const { MongoMemoryServer } = require("mongodb-memory-server");
    const mongoServer = await MongoMemoryServer.create({
      binary: { version: "6.0.14" },
    });
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
    console.log("connected to in-memory MongoDB server at:", mongoUri);
    return;
  } catch (err) {
    console.error("Failed to connect to any MongoDB instance:", err.message);
  }
}

module.exports = ConnectTODB;
