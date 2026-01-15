import express from "express";
import { addmealProduct,getmealProducts } from "../Controllers/mealoption.js";
import { Authenticated } from "../Middlewares/adminauth.js";



const router=express.Router();

//add products

router.post('/add/meal',Authenticated ,addmealProduct);

// //get products
router.get('/meal/all',getmealProducts);
// //product by id
// router.get('/:id',getProductById)

// //update by id
// router.put('/:id',updateProductById)
// //delete by id
// router.delete('/:id',deleteProductById)



export default router