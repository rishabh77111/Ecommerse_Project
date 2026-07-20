import { NextFunction, Request, Response } from "express";
import { Role } from "../@types/enum.types";
import AppError from "../utils/customError.util";
import { verifyToken } from "../utils/jwt.utils";

export const authenticate = (roles?: Role[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            //* get access token
            const access_token = req.cookies?.["access_token"];

            if (!access_token) {
                throw new AppError("Unauthorized. Access denied", 401);
            }


            //* verify token
            const decoded_data = verifyToken(access_token);
            if (!decoded_data) {
                throw new AppError("Invalid token. Access denied", 401);
            }

            //* check role
            if (roles && !roles.includes(decoded_data.role)) {
                throw new AppError("Forbidden. Cannot access this resource", 403);
            }

            next();
        } catch (error) {
            next(error);
        }
    };
};

