import express from 'express';
import { login, profile, register, users, googleAuth } from '../Controllers/user.js';
import { Authenticated } from '../Middlewares/auth.js';

const router = express.Router();

// 🔹 Register a new user
router.post('/register', register);

// 🔹 Login with email-password
router.post('/login', login);

// 🔹 Google Auth: Login if exists, else Register + Login
router.post('/google-auth', googleAuth);

// 🔹 Get all users (Admin or dev-only usage)
router.get('/all', users);

// 🔹 Get logged-in user profile (Protected route)
router.get('/profile', Authenticated, profile);

export default router;
