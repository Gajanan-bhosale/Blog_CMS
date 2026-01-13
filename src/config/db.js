import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log('DataBase connection successful');
  } catch (error) {
    console.log('Failed to connect database');
    process.exit(1);
  }
};

export default dbConnection;
