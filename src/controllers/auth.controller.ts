import { NextFunction, Request, Response } from "express";
import AppError from "../utils/customError.util";
import User from "../models/user.model";
//import bcrypt from 'bcrypt'
import { comparePassword, hashPassword } from "../utils/bcrypt.utils";
import { upload } from "../utils/cloudinary.utils";
import { generateWebToken } from "../utils/jwt.utils";
import ENV_CONFIG from '../config/env.config'; 

//! register 
export const register=async (req:Request,res:Response,next:NextFunction)=>{
    try {
        const {full_name,email,password}=req.body;
        const file=req.file;
        const filePath=req.file?.path ?? null;
        
        if(!full_name){
            const error=new AppError("full name is required",400);
            throw error;
        }

         if(!email){
            const error=new AppError("email is required",400);
            throw error;
        }

         if(!password){
            const error=new AppError("password is required",400);
            throw error;
        }

        //* instance of user
        const user=new User({full_name,email,password});

        //*hash password 
        const hash=await hashPassword(password);
        user.password=hash;

        //* upload profile image to cloudinary
        if(file){
            const {path,public_id}=await upload(file,"/profile_images");
            user.profile_image={
                path:path,
                public_id:public_id,
            }
        }

        //*save user
        await user.save();

        res.status(201).json({
            message:"Account created",
            data:{
                _id:user._id,
                email:user.email,
                full_name:user.full_name,
                profile_image:filePath,
                role:user.role,
            },
            status:"success",
            success:true,
        });

    } catch (error) {
        next(error);
    }
};


//!login

export const login=async (req:Request,res:Response,next:NextFunction)=>{
    try {

    const {email,password}=req.body;
    if(!email){
        const error=new AppError("Email is required",400);
        throw error;
    }
     if(!password){
        const error=new AppError("password is required",400);
        throw error;
    }

    //*find user by email
    const user=await User.findOne({email}).select("+password");

    if(!user){
        const error=new AppError("Invalid Credentials",400);
        throw error;
    }
    const passwordMatched=await comparePassword(password,user.password);
    if(!passwordMatched){
        const error=new AppError("Invalid Credentials",400);
        throw error;
    }


     //* genrate jwt token
        const access_token=generateWebToken({
            _id:user._id,
            email:user.email,
            role:user.role,
        });

              //* set cookie
        res.cookie("access_token", access_token, {
            httpOnly: true,
            secure: ENV_CONFIG.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: ENV_CONFIG.COOKIE_EXPIRY * 24 * 60 * 60 * 1000, // uses your .env COOKIE_EXPIRY value
        });
      res.status(201).json({
            message:"Account login",
            data:{
                _id:user._id,
                email:user.email,
                full_name:user.full_name,
                role:user.role,
            },
            access_token,
            status:"success",
            success:true,
        });
    } catch (error) {
        next(error);
    }

};