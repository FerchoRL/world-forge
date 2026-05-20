import mongoose from "mongoose";

mongoose.set('bufferCommands', false)

export async function connectToMongoDB(uri: string): Promise<void> {
    try {
        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 5000,
            connectTimeoutMS: 5000,
            socketTimeoutMS: 10000,
        });
        const { name, host } = mongoose.connection;
        console.log(`Mongo connected. Database: ${name} | Host: ${host}`);
    }catch (error) {
        console.error("Error connecting to MongoDB:", error);
        throw error;
    }
}