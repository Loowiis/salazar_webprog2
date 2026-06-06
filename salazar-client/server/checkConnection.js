import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDb } from './db.js';
import { seedAdmin } from './seedAdmin.js';
import { seedDefaultArticles } from './seedArticles.js';
import Article from './models/Article.js';
import User from './models/User.js';

dotenv.config();

try {
  await connectDb();
  await seedAdmin();
  await seedDefaultArticles();

  const userCount = await User.countDocuments();
  const articleCount = await Article.countDocuments();
  console.log(`MongoDB connected successfully.`);
  console.log(`Database: ${mongoose.connection.name}`);
  console.log(`Collection: users`);
  console.log(`Users found: ${userCount}`);
  console.log(`Collection: articles`);
  console.log(`Articles found: ${articleCount}`);
} catch (error) {
  console.error(`MongoDB connection failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect().catch(() => {});
}
