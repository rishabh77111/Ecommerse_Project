import mongoose, { model } from 'mongoose';

const brandSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"brand name is required"],
        unique:true,
        trim:true,
    },

    description:{
        type:String,
        minLength:[10,"Description have minimum 10 chracters"],
        trim:true,
    },
    logo:{
        path:{
            type:String,
            required:[true,"logo path is required"],
        },
        public_id:{
            type:String,
            required:[true,"logo public id is required"],
        },
    }

},{timestamps:true});

const Brand=mongoose.model ("brand",brandSchema);

export default Brand;