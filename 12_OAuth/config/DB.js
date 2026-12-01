

import mongoose from "mongoose";


async function connectDB()
{
    try {
        const connect =await mongoose.connect(process.env.MONGODB_URI);

        console.log("DB connected")

        return connect;
        
    } catch (error) {

            throw new Error(error)
    }
}

export default connectDB;