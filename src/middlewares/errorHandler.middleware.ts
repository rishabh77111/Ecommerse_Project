import { NextFunction, Request, Response } from "express";
import { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";

export const errorHandler=(error:any,req:Request,res:Response,next:NextFunction)=>{
    let message=error?.message ?? "Something went wrong";
    const status=error?.status ?? "error";
    let statusCode=error?.statusCode ?? 500;

    if(error instanceof JsonWebTokenError){
        message="invalid token. access denied";
        statusCode=401;
    }

      if(error instanceof TokenExpiredError){
        message="token expired. access denied";
        statusCode=401;
    }

    res.status(statusCode).json({
        message,
        status,
        success:false,
        data:null,
        stack:error?.stack,
    });
    

};