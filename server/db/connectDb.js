import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB Database successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB Database:", error);
    process.exit(1);
  }
};

export default connectDb;