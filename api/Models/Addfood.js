import mongoose from "mongoose";

const addfoodSchema=new mongoose.Schema({

    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        require:true
    },
    food1:{type:String,require:true},
    food2:{type:String,require:true},
    food3:{type:String,require:true},
    food4:{type:String,require:true},
    hotelName:{type:String,require:true},
    price:{type:Number,require:true},
    address:{type:String,require:true},
    suggestion:{type:String,require:true},
    createdAt:{type:Date,default:Date.now},
})

export const Addfood=mongoose.model("Addfood",addfoodSchema);