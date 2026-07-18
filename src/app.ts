import express from 'express';
import { connectDB } from './config/db.config';
const app=express();

const DB_URI="mongodb://localhost:27017/Ecommerse_Project";
connectDB(DB_URI);

//! health routes

app.get("/", (req, res) => {
    console.log("health route");
    res.status(200).json({
        message: "server is healthy",
        success: true,
    });
});
export default app;