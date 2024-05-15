import dotenv from 'dotenv';
dotenv.config({ path: "../.env" });
import mongoose from 'mongoose';

export default async function connectToDB(){
    try {
        return await mongoose.connect(`mongodb://localhost:27017/${process.env.MONGO_DATABASE}`);
      } catch (error) {
        console.error('Error connecting to MongoDB:', error);
      }
}
