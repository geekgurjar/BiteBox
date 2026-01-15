import mongoose from "mongoose";

const tiffinSchema=new mongoose.Schema({
    title:{type:String,require:true},
    description:{type:String,require:true},
    price1:{type:Number,require:true},
    price2:{type:Number,require:true},
    price3:{type:Number,require:true},
    rating:{type:Number,require:true},
    distance:{type:Number,require:true},
    cooktime:{type:Number,require:true},
    category:{type:String,require:true},
    qty:{type:Number,require:true},
    imgSrc:{type:String,require:true},
    createdAt:{type:Date,default:Date.now},
})

export const Tiffin=mongoose.model("Tiffin",tiffinSchema);