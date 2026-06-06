import mongoose from 'mongoose';

export const dbName = process.env.MONGODB_DB_NAME || 'salazar-webprog';

export const connectDb = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not set. Add it to .env before starting the server.');
  }

  await mongoose.connect(process.env.MONGODB_URI, {
    dbName,
  });
};
