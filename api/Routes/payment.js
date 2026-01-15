import express from "express";
import { checkout, verify, userOrder, allOrders,updateOrderById } from "../Controllers/payment.js";
import { Authenticated } from '../Middlewares/auth.js';
import { body, validationResult } from 'express-validator'; // Example for validation

const router = express.Router();

// Checkout with validation
router.post(
    '/checkout',
    body('amount').isNumeric(),
    body('cartItems').isArray(),
    body('userShipping').isObject(),
    body('userId').isString(),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    },
    checkout
);

// Verify payment and save to DB
router.post('/verify-payment', verify);

// User orders
router.get("/userorder", Authenticated, userOrder);

// All orders
router.get("/orders", allOrders);

//update order

router.put('/:id',updateOrderById)


// Error handling middleware
router.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Something went wrong!" });
});

export default router;