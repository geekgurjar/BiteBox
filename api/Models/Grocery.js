import mongoose from "mongoose";

const grocerySchema=new mongoose.Schema({
    title:{type:String,require:true},
    description:{type:String,require:true},
    price:{type:Number,require:true},
    rating:{type:Number,require:true},
    distance:{type:String,require:true},
    cooktime:{type:Number,require:true},
    category:{type:String,require:true},
    qty:{type:Number,require:true},
    imgSrc:{type:String,require:true},
    openTime:{type:String,require:true},
    closeTime:{type:String,require:true},
    createdAt:{type:Date,default:Date.now},
})

export const Grocerys=mongoose.model("Grocery",grocerySchema);