import mongoose from 'mongoose';

export const connectDatabase = async (uri) => {
  await mongoose.connect(uri);
  console.log('MongoDB connected');
};
