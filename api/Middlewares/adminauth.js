import jwt from "jsonwebtoken";
import { Admin } from "../Models/Admin.js";
export const Authenticated=async (req,res,next)=>{
    const token=req.header("admin");

    if(!token) return res.json({message:"Login first"})

        const decode=jwt.verify(token,"#$%@()");
       const id=decode.adminId;

       let admin =await Admin.findById(id);

       if(!admin) return res.json({message:"user not exist"})

        req.admin=admin
        next();
}