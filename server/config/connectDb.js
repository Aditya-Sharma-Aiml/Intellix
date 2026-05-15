import mongoose from "mongoose";

const connectDb = async () => {
  try {
    console.log("🔄 Attempting to connect to MongoDB Atlas...");

    if (!process.env.MONGODB_URL) {
      throw new Error("MONGODB_URL environment variable is not set");
    }

    console.log(
      "Connection string:",
      process.env.MONGODB_URL.substring(0, 50) + "...",
    );

    await mongoose.connect(process.env.MONGODB_URL, {
      retryWrites: true,
      w: "majority",
      serverSelectionTimeoutMS: 30000,
      connectTimeoutMS: 30000,
      socketTimeoutMS: 30000,
      family: 4, // Use IPv4
    });
    console.log("✅ DataBase Connected Successfully");
  } catch (error) {
    console.error(`❌ DataBase Connection Error: ${error.message}`);
    console.error(`Error Code: ${error.code}`);
    console.error("Full Error:", error);
    // Retry connection after 5 seconds
    setTimeout(connectDb, 5000);
  }
};

export default connectDb;
