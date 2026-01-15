import express from "express";
import mongoose from "mongoose";
import bodyParser from "express";
import userRoutes from "./Routes/user.js";
import adminRoutes from "./Routes/admin.js";
import productRoutes from "./Routes/product.js";
import cartRoutes from "./Routes/cart.js";
import addressRoutes from "./Routes/address.js";
import paymentRoutes from "./Routes/payment.js";
import addmealRoutes from "./Routes/addmeal.js";
import milanRoutes from "./Routes/milan.js";
import bikanerRoutes from "./Routes/bikaner.js";
import chineesRoutes from "./Routes/chinees.js";
import tiffinRoutes from "./Routes/tiffin.js";
import addfoodRoutes from "./Routes/addfood.js";
import mealoptionRoutes from "./Routes/mealoption.js";
import groceryRoutes from "./Routes/grocerys.js";

import cors from 'cors';
import dotenv from "dotenv";
import { Payment } from "./Models/Payment.js";
import { createServer } from "http";
import { Server } from "socket.io";

dotenv.config();

const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: true,
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    }
});

app.use(bodyParser.json());
app.use(cors({
    origin: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
}));

// Home
app.get('/', (req, res) => res.json({ message: "everything fine" }));

// Routes
app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/product', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/address', addressRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/custom', addmealRoutes);
app.use('/api/product/milan', milanRoutes);
app.use('/api/product/bikaner', bikanerRoutes);
app.use('/api/product/chinees', chineesRoutes);
app.use('/api/product/tiffin', tiffinRoutes);
app.use('/api/product/addfoodbyuser', addfoodRoutes);
app.use('/api/product/mealoption', mealoptionRoutes);
app.use('/api/grocery', groceryRoutes);

// MongoDB Connection
mongoose.connect(
    process.env.MONGO_DB, {
        dbName: "BiteBox_Database"
    }
).then(() => {
    console.log("MongoDB connected successfully");
    watchOrders();
}).catch((err) => console.log(err));

// Watch for new orders in Payment collection
function watchOrders() {
    const changeStream = Payment.watch();
    changeStream.on("change", (change) => {
        if (change.operationType === "insert") {
            console.log("New order detected:", change.fullDocument);
            io.emit("newOrder", change.fullDocument);
        }
    });
}

const port = process.env.PORT || 5000;
server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
