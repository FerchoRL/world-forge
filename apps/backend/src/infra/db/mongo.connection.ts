import mongoose from "mongoose";

mongoose.set('bufferCommands', false)

const DEFAULT_SERVER_SELECTION_TIMEOUT_MS = 5000
const DEFAULT_CONNECT_TIMEOUT_MS = 5000
const DEFAULT_SOCKET_TIMEOUT_MS = 10000

function getMongoTimeout(envVarName: string, defaultValue: number): number {
    const rawValue = process.env[envVarName]

    if (!rawValue) {
        return defaultValue
    }

    const parsedValue = Number(rawValue)

    if (!Number.isFinite(parsedValue) || parsedValue < 0) {
        console.warn(
            `Ignoring invalid ${envVarName} value "${rawValue}". Falling back to ${defaultValue}ms.`,
        )
        return defaultValue
    }

    return parsedValue
}

export async function connectToMongoDB(uri: string): Promise<void> {
    try {
        const serverSelectionTimeoutMS = getMongoTimeout(
            'MONGO_SERVER_SELECTION_TIMEOUT_MS',
            DEFAULT_SERVER_SELECTION_TIMEOUT_MS,
        )
        const connectTimeoutMS = getMongoTimeout(
            'MONGO_CONNECT_TIMEOUT_MS',
            DEFAULT_CONNECT_TIMEOUT_MS,
        )
        const socketTimeoutMS = getMongoTimeout(
            'MONGO_SOCKET_TIMEOUT_MS',
            DEFAULT_SOCKET_TIMEOUT_MS,
        )

        await mongoose.connect(uri, {
            serverSelectionTimeoutMS,
            connectTimeoutMS,
            socketTimeoutMS,
        });
        const { name, host } = mongoose.connection;
        console.log(`Mongo connected. Database: ${name} | Host: ${host}`);
    }catch (error) {
        console.error("Error connecting to MongoDB:", error);
        throw error;
    }
}