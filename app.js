import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

import userRoute from './src/api/user/userRoutes.js';
import blogRoute from './src/api/blogs/blogsRoutes.js';
import likeRoute from './src/api/likes/likeRoutes.js';
import commentRoute from './src/api/comments/commentsRoutes.js';
import dbConnection from './src/config/db.js';

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(cookieParser());
app.use(helmet());

app.use('/api/v1/auth', userRoute);
app.use('/api/v1/blog', blogRoute);
app.use('/api/v1/blogs', likeRoute);
app.use('/api/v1/comment', commentRoute);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await dbConnection();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server', error);
    process.exit(1);
  }
};

startServer();
