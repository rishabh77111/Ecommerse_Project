//! Schema
import mongoose from "mongoose";

export interface IUser extends mongoose.Document{
    full_name:string,
    email:string,
    role:'USER'|'ADMIN';
    password:string,
    profile_image?:string,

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
         enum: ["user", "admin"],   
         default: "user",

    },

    password:{
        type:String,
        required:[true,"password is required"],
        select:false,
    },

    //profile_image:'uploads/1.jpg'
    profile_image:{
        type:String,
        default:null,
    }
},{timestamps:true});


//! model
const User=mongoose.model<IUser>("user",userSchema);

export default User;