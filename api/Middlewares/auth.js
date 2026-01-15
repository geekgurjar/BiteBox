import jwt from "jsonwebtoken";
import { User } from "../Models/user.js";
export const Authenticated =async (req,res,next)=>{
    const token=req.header("Auth");

    if(!token) return res.json({message:"Login first"})

        const decode=jwt.verify(token,"#$%@()");
       const id=decode.userId;

       let user =await User.findById(id);

       if(!user) return res.json({message:"user not exist"})

        req.user=user
        next();
}