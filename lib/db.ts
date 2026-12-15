import mongoose from "mongoose";


const connectionString = process.env.connectionString


export const connectDB = async () => {
    if (!connectionString) {
        throw new Error("Missing required environment variable: connectionString")
    }

    await mongoose.connect(connectionString)
}