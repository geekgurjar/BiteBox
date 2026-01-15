import mongoose from "mongoose";

const adminSchema=new mongoose.Schema({
    name:{type:String,require:true},
    email:{type:String,require:true,unique:true},
    password:{type:String,require:true},
    createdAt:{type:Date,default:Date.now},
    
})

export const Admin=mongoose.model("Admin",adminSchema);