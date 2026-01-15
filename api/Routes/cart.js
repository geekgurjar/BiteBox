import express from "express";
import { addToCart, clearProductFromCart, decreaseProductQty, removeProductFromCart, userCart } from "../Controllers/cart.js";
import { Authenticated } from "../Middlewares/auth.js";

const router=express.Router();

//Add to cart

router.post('/add',Authenticated,addToCart);

//get user cart
router.get('/user',Authenticated,userCart)

//remove from cart

router.delete("/remove/:productId",Authenticated,removeProductFromCart);

//clear cart
router.delete("/clear",Authenticated,clearProductFromCart);
//decrease qty by 1
router.post('/--qty',Authenticated,decreaseProductQty)

export default router