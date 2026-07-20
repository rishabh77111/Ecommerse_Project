import jwt from 'jsonwebtoken';
import { Role } from '../@types/enum.types';
import mongoose from 'mongoose';
import AppError from './customError.util';
import ENV_CONFIG from '../config/env.config';

interface IJwtPayload {
    _id: mongoose.Types.ObjectId;
    email: string;
    role: Role;
}

interface IJwtReturn extends IJwtPayload {
    iat: number;
    exp: number;
}

export const generateWebToken = (payload: IJwtPayload): string => {
    try {
        return jwt.sign(payload, ENV_CONFIG.JWT_SECRET, {
            expiresIn: ENV_CONFIG.JWT_EXPIRES_IN as any,
        });
    } catch (error) {
        console.log(error);
        throw new AppError("Failed to generate token", 500);
    }
};

//! verify token
export const verifyToken = (token: string) => {
    try {
        return jwt.verify(token, ENV_CONFIG.JWT_SECRET) as IJwtReturn;
    } catch (error) {
        console.log(error);
        throw error;
    }
};