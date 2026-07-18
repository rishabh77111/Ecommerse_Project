import multer from 'multer';
import fs from 'fs';
export const uploader=()=>{
    
    const folder="uploads/";
    if(!fs.existsSync(folder)){
        fs.mkdirSync(folder,{recursive:true});
    }

  const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads/");
    },
    filename:(req,file,cb)=>{
        cb(null,file.originalname);
    }
  });

  const upload=multer({storage:storage});
  return upload;
};