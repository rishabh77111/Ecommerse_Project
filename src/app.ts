
import express from 'express';
import { connectDB } from './config/db.config';
import { errorHandler } from './middlewares/errorHandler.middleware';
import AppError from './utils/customError.util';
import authRoutes from './routes/auth.routes';
import brandRoutes from './routes/brand.routes';
import cookieParser from "cookie-parser";
import ENV_CONFIG from '../src/config/env.config.js'; 

const app=express();

const DB_URI=ENV_CONFIG.DB_URI!!;
connectDB(DB_URI);


//! using middleware
app.use(express.json());
app.use(cookieParser());


//!using routes
app.use("/api/v1/auth",authRoutes);
app.use("/api/v1/brands",brandRoutes);



//! health routes

app.get("/", (req, res) => {
    console.log("health route");
    res.status(200).json({
        message: "server is healthy",
        success: true,
    });
});

//! path not found and checking errorHandler middleware working fine or not so i write another middleware

app.use((req,res,next)=>{
    const message=`can not ${req.method} on ${req.path}`;
    // const error:any=new Error(message);
    // error.status='fail';
    // error.statusCode=404;
    // next(error);

    const error=new AppError(message,404);
    next(error);

});

app.use(errorHandler);


export default app;