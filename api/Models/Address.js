import mongoose from "mongoose";

const addressSchema=new mongoose.Schema({

    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        require:true
    },
    fullName:{type:String,require:true},
    mobileNo:{type:String,require:true},
    pincode:{type:Number,require:true},
    address:{type:String,require:true},
    landmark:{type:String,require:true},
    alternateMobileNo:{type:String,require:true},
    latitude:{type:Number,require:true},
    longitude:{type:Number,require:true},
    createdAt:{type:Date,default:Date.now},
})

export const Address=mongoose.model("Address",addressSchema);
