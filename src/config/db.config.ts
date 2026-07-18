import mongoose from 'mongoose';
export const connectDB=async (DB_URI:string)=>{
try {
    await mongoose.connect(DB_URI);
    console.log("Database connection successful");
} catch (error) {
    console.log(error);
    console.log("Database connection failed");
}
};