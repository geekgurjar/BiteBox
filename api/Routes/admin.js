import express from 'express';
import {loginAdmin,registerAdmin,profileAdmin } from '../Controllers/admin.js';
import {Authenticated } from '../Middlewares/adminauth.js';

const router=express.Router();

//admin login

router.post("/adminLog",loginAdmin);

//admin register
router.post("/adminReg",registerAdmin);

//get user
router.get('/profile',profileAdmin)


export default router