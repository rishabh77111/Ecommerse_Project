import multer, { FileFilterCallback } from 'multer';
import fs from 'fs';
import path from 'path';
import AppError from '../utils/customError.util';
import { Request } from 'express';
export const uploader=()=>{
    
    const folder="uploads/";
    const fileSize=5*1024*1024*1024; //5mb in bytes
    const allowed_extensions=[".png",".jpg",".webp",".jpeg",".svg","pdf"];
    const allowed_mimetypes=['image/png',"image/jpeg","image/webp","image/jpg","image/svg+xml","doc/pdf"]
    if(!fs.existsSync(folder)){
        fs.mkdirSync(folder,{recursive:true});
    }

    //! multer disk storage

  const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads/");
    },
    filename:(req,file,cb)=>{
        const fileName=Date.now()+"-"+file.originalname;
        cb(null,fileName);
    }
  });


  //! file filter

  const fileFilter=(req:Request,file:Express.Multer.File,cb:FileFilterCallback)=>{
    if(!allowed_extensions.includes(path.extname(file.originalname))){
        cb(new AppError(`Invalid file format.only ${allowed_mimetypes.join(",")} are allowed`,400));
      return;
    }

     if(!allowed_mimetypes.includes(file.mimetype)){
        cb(new AppError(`Invalid file format.only ${allowed_mimetypes.join(",")} are allowed`,400));
      return;
    }
    cb(null,true);
  }


  //! multer upload instance
  const upload=multer({storage:storage,fileFilter:fileFilter,limits:{fileSize:fileSize}});
  return upload;
};