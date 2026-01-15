import {Admin } from "../Models/Admin.js";
import bcrypt from "bcryptjs"
import jwt from"jsonwebtoken";
import validator from "validator";

//admin  register

export const registerAdmin=async (req,res)=>{
    const{name,email,password}=req.body;

    try {
        let admin= await Admin.findOne({email})
        if(admin) return res.json({message:"email already exist",sucess:false})


               // validation
                if(!validator.isEmail(email)){
                    return res.json({success:false,message:"Please enter valid Email"});
                }

                if(password.length<12){
                    return res.json({sucess:false,message:"Please enter strong password"})
                }


            const hashPass=await bcrypt.hash(password,10);

         admin=await Admin.create({name,email,password:hashPass});
        res.json({message:"user registration sucessfully...",admin,success:true});



    } catch (error) {
        res.json({message:error.message});
    }
};

//admin login

export const loginAdmin=async(req,res)=>{
    const {email,password}=req.body;

    try {
        let admin=await Admin.findOne({email});
        if(!admin) return res.json({message:"User Not Found",sucess:false});

        const validPassword=await bcrypt.compare(password,admin.password);
        if(!validPassword)
            return res.json({message:"Invalid Credential",sucess:false}); 

        const token=jwt.sign({adminId:admin._id},"#$%@()",{
            expiresIn:'365d'
        })


        res.json({message:`Welcome ${admin.name}`,token,sucess:true})
    } catch (error) {
        res.json({message:error.message});
    }


}
//user profile
export const profileAdmin=async (req,res)=>{
    res.json({admin:req.admin})
}
