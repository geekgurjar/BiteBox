import mongoose from "mongoose";

const MealSchema=new mongoose.Schema({

    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        require:true
    },
    monday:{breakfast:{type:String,require:true},lunch:{type:String,require:true},dinner:{type:String,require:true}},
    tuesday:{breakfast:{type:String,require:true},lunch:{type:String,require:true},dinner:{type:String,require:true}},
    wed:{breakfast:{type:String,require:true},lunch:{type:String,require:true},dinner:{type:String,require:true}},
    thu:{breakfast:{type:String,require:true},lunch:{type:String,require:true},dinner:{type:String,require:true}},
    fri:{breakfast:{type:String,require:true},lunch:{type:String,require:true},dinner:{type:String,require:true}},
   sat:{breakfast:{type:String,require:true},lunch:{type:String,require:true},dinner:{type:String,require:true}},
   sun:{breakfast:{type:String,require:true},lunch:{type:String,require:true},dinner:{type:String,require:true}},
    createdAt:{type:Date,default:Date.now},
})

export const Meal=mongoose.model("Meal",MealSchema);