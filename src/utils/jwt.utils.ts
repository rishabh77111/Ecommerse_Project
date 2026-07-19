import jwt from 'jsonwebtoken';
import { Role } from '../@types/enum.types';
import mongoose from 'mongoose';
import AppError from './customError.util';

interface IJwtPayload{
    _id:mongoose.Types.ObjectId;
    email:string,
    role:Role;
}

export const genrateWebToken=(payload:IJwtPayload)=>{
    try {
        return jwt.sign(payload,"hjdshgsfahfdgshhgadsfdgh",{expiresIn:"7d"});
    } catch (error) {
        console.log(error);
        throw new AppError("Failed to generate token", 500);
    }
}
