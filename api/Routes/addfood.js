import express from "express"
import { addfood } from "../Controllers/addfood.js";
import { Authenticated } from "../Middlewares/auth.js";

const router=express.Router();

//add address

router.post("/addfood",Authenticated,addfood);

// //get address
// router.get('/get',Authenticated,getAddress)

export default router;