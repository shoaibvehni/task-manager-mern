const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Local: mongodb://127.0.0.1:27017/mydatabase
    // Cloud: mongodb+srv://username:password@cluster.mongodb.net/databasename?retryWrites=true&w=majority
    
    const mongoURL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/mydatabase";
    
    await mongoose.connect(mongoURL);
    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.log("DB Connection Error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
