
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGODB_URI);

    console.log("DB connected successfully");

    return connect;
  } catch (error) {
    console.log(error.message);
    throw error;
  }
};

export default connectDB;
