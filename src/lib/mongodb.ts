import dns from "node:dns";
import mongoose from "mongoose";

// Read the MongoDB connection string from .env.local
const MONGODB_URI = process.env.MONGODB_URI;

// In Next.js development mode, files reload frequently.
// We store the connection on globalThis so we reuse the existing connection
// instead of opening a new one on every reload.
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

const globalForMongoose = globalThis as unknown as {
  mongooseCache?: MongooseCache;
};

const cached: MongooseCache = globalForMongoose.mongooseCache || {
  conn: null,
  promise: null,
};

globalForMongoose.mongooseCache = cached;

export async function connectToDatabase() {
  if (!MONGODB_URI) {
    throw new Error(
      "MONGODB_URI is not defined. Please add it to your .env.local file."
    );
  }

  // On some Windows networks, local DNS blocks SRV lookups for mongodb+srv://.
  if (MONGODB_URI.startsWith("mongodb+srv://")) {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  }

  // Return existing connection if already connected
  if (cached.conn) {
    return cached.conn;
  }

  // Start a new connection if one is not already in progress
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
