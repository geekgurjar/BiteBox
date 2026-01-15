import express from "express"
import { addMeal,getUserMeal,deleteMealById } from "../Controllers/addmeal.js";
import { Authenticated } from "../Middlewares/auth.js";

const router=express.Router();

//add address

router.post("/add",Authenticated,addMeal);

//get address
router.get('/get',Authenticated,getUserMeal)

//delete
router.delete('/:id',Authenticated,deleteMealById)

export default router;