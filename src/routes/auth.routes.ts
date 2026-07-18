import express from 'express';
import { login, register } from '../controllers/auth.controller';
//import multer from 'multer';
import { uploader } from '../middlewares/multer.middleware';
const router=express.Router();


//! multer upload instance
// const upload=multer({dest:"uploads"});  --Automatically create folder
// console.log(upload);

// const storage=multer.diskStorage({
//     destination:(req,file,cb)=>{
//         cb(null,"uploads/")
//     },
//     filename:(req,file,cb)=>{
//         cb(null,file.originalname);
//     }
// })
// const upload=multer({storage:storage});


//! multer upload
const upload=uploader();

router.post("/register",upload.single("profile_image"),register);
router.post("/login",login)
export default router;