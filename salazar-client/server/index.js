import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import { connectDb } from './db.js';
import articlesRouter from './routes/articles.js';
import usersRouter from './routes/users.js';
import { seedAdmin } from './seedAdmin.js';
import { seedDefaultArticles } from './seedArticles.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/users', usersRouter);
app.use('/api/articles', articlesRouter);

app.use((error, _req, res, _next) => {
  console.error(error);

  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid id.' });
  }

  if (error.code === 11000) {
    const duplicateErrors = Object.keys(error.keyPattern || {}).reduce(
      (nextErrors, key) => ({ ...nextErrors, [key]: `${key} already exists.` }),
      {}
    );
    return res.status(400).json({ errors: duplicateErrors });
  }

  return res.status(500).json({ message: 'Server error. Please try again.' });
});

connectDb()
  .then(async () => {
    await seedAdmin();
    await seedDefaultArticles();

    app.listen(port, () => {
      console.log(`API server running on http://localhost:${port}`);
      console.log(`MongoDB connected to database: ${mongoose.connection.name}`);
    });
  })
  .catch((error) => {
    console.error('Unable to connect to MongoDB:', error.message);
    process.exit(1);
  });
