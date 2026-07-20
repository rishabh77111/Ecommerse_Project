//! Schema
import mongoose from "mongoose";
import { Role } from "../@types/enum.types";

export interface IUser extends mongoose.Document{
    full_name:string,
    email:string,
    role:Role;
    password:string,
    profile_image?:{
        path:string,
        public_id:string,
    },

}
const userSchema=new mongoose.Schema({

    full_name:{
        type:String,
        required:[true,"full_name is required"],
        minLength:[3,"full_name charcater must be atleast 3"],
        trim:true,
    },

    email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"Username already exists"],
        trim:true,
    },

    role:{
         type: String,
         enum: Object.values(Role), //here mongoose want array  
         default:Role.USER,

    },

    password:{
        type:String,
        required:[true,"password is required"],
        select:false,
    },

    //profile_image:'uploads/1.jpg'
    //profile_imagge:'{path:'uploads/1.jpg'.public-id:'jdhcj'}
    profile_image:{
        type:{
            path:{
                type:String,
                required:[true,"image path is required"],
            },
            public_id:{
                type:String,
                required:[true,"public id is required"],
            }
        },
        default:null,
    }
},{timestamps:true});


//! model
const User=mongoose.model<IUser>("user",userSchema);

export default User;