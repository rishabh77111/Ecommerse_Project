import { NextFunction, Request, Response } from "express";
import AppError from "../utils/customError.util";
import Brand from "../models/brand.model";
import { deleteFromCloudinary, upload } from "../utils/cloudinary.utils";
import { uploader } from "../middlewares/multer.middleware";

export const create=async (req:Request,res:Response,next:NextFunction)=>{
    try {
        const {name,description}=req.body;
        const file=req.file;
        
        if(!name){
            const error=new AppError("Brand name is required",400);
            throw error;
        }
        if(!description){
            const error=new AppError("Brand description is required",400);
            throw error;
        }
        if(!file){
            const error=new AppError("Brand logo is required",400);
            throw error;
        }

        const newbrand=new Brand ({name,description});

        if(file){
            const {path,public_id}=await upload(file,"/brands");
            newbrand.logo={
                path:path,
                public_id:public_id,
            }
        }

        await newbrand.save();
        res.status(201).json({
            message:"New brand added",
            data:newbrand,
        });
    } catch (error) {
        next(error);
    }
}

export const getAll=async (req:Request,res:Response,next:NextFunction)=>{
    try {
        const brands= await Brand.find({});
        
        res.status(200).json({
        message:"data fetched successfully",
        data:brands,
    });
    } catch (error) {
        error=new AppError("failed to fetch brands",400);
        next(error);
    }
}

export const getById=async (req:Request,res:Response,next:NextFunction)=>{
   try {
        const {id}=req.params;
        const brand=await Brand.findById({_id:id});
        res.status(200).json({
            message:`brand at id:${id} fetched successfully`,
            data:brand,
        });
   } catch (error) {
        error=new AppError(`failed to fetch id:{id} brand`,400);
        next(error);
   }    
}

export const updateBrand=async(req:Request,res:Response,next:NextFunction)=>{
    try {
        const {id}=req.params;
        const {name,description}=req.body;
        const file=req.file;

        const brand=await Brand.findOne({_id:id});

        if(!brand){
            const error=new AppError("brand not found",400);
            throw error;  
        }

        if(name){
            brand.name=name;
        }
        if(description){
            brand.description=description;
        }
        if(file){
           //* delete old logo
            if (brand.logo?.public_id) {
                await deleteFromCloudinary(brand.logo.public_id);   
             }

             const {path,public_id}=await upload(file ,"/brands");
             brand.logo={
                path:path,
                public_id:public_id,
             }
        }
        await brand.save();
        res.status(200).json({
            message:"brand updated successfully",
            data:brand,
        });


    } catch (error) {
        //console.log(error);
          error=new AppError(`failed to update id:{id} brand`,400);
          next(error);
    }
}

export const deleteBrand=async (req:Request,res:Response,next:NextFunction)=>{
    const {id}=req.params;
    const brand=await Brand.findOne({_id:id});

    if (!brand) throw new AppError(`brand:${id} not found`, 404);

       //* delete old logo
      if (brand.logo?.public_id) {
            await deleteFromCloudinary(brand.logo.public_id);   
         }
    await brand.deleteOne();

    res.status(200).json({
        message:"Brand deleted successfully",
        data:null,
    });
}