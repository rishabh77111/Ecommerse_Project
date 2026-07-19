import cloudinary from "../config/cloudinary.config";
import fs from 'fs';
export const upload=async (file:Express.Multer.File,dir="/")=>{
    try {
        const folder="Ecommerse-Project" + dir;
        const {secure_url:path,public_id}=await cloudinary.uploader.upload(file.path,{
            resource_type:"auto",
            unique_filename:true,
            folder,
            transformation:{
                width:800,
                height:800,
                crop:'fill',
                fetch_format:"auto",
                gravity:'face',
            }
        });

        //* delet from local uploads folder
        if(fs.existsSync(file.path)){
            fs.unlinkSync(file.path);
        }
        return{
            path,
            public_id,
        };

    } catch (error) {
        console.log(error);
        throw new Error("something went wrong");
    }
}

export const deleteFromCloudinary=async (public_id:string)=>{
  return await cloudinary.uploader.destroy(public_id);
};