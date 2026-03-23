import mongoose from "mongoose";

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  const MONGODB_URI = process.env.DATABASE_URL;

  if (!MONGODB_URI) {
    throw new Error("Please define the DATABASE_URL environment variable inside .env.local");
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      console.log("=> connected to database");
      return mongoose;
    }).catch((error) => {
      console.error("=> database connection failed:", error);
      cached.promise = null; // Reset promise to allow retries
      throw error;
    });
  }
  
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null; // Reset promise if connecting fails
    throw e;
  }
  
  return cached.conn;
}

export default connectDB;
