import express from "express";
import { addProduct, getProducts, getProductById, updateProductById, deleteProductById } from "../Controllers/bikaner.js";
// import { Authenticated } from "../Middlewares/adminauth.js";



const router=express.Router();

//add products

router.post('/add',addProduct);

//get products
router.get('/all',getProducts);
//product by id
router.get('/:id',getProductById)

//update by id
router.put('/:id',updateProductById)
//delete by id
router.delete('/:id',deleteProductById)



export default router