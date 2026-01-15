import { Payment } from "../Models/Payment.js";
import { User } from "../Models/user.js";
import Razorpay from "razorpay";
import dotenv from "dotenv";
import pkg from 'sib-api-v3-sdk';

dotenv.config();

const { ApiClient, TransactionalEmailsApi } = pkg;

// ✅ Brevo Email API Setup
const brevoClient = ApiClient.instance;
const apiKey = brevoClient.authentications['api-key'];
apiKey.apiKey = process.env.BREVO_API_KEY;

// ✅ Razorpay Setup
const razorpay = new Razorpay({
    key_id: process.env.RAZERPAY_KEY_ID,
    key_secret: process.env.RAZERPAY_KEY_SECRET,
});

// ✅ Send Email Notification (Admin + User separately)
const sendEmailNotification = async (order) => {
    const apiInstance = new TransactionalEmailsApi();
    const { orderId, amount, orderItems, userShipping, userId, payStatus } = order;

    // 📧 Get user's email
    let userEmail = '';
    try {
        const user = await User.findById(userId);
        userEmail = user?.email || '';
    } catch (err) {
        // Ignore error silently
    }

    // ✅ Format for Admins
    let orderItemsHtmlAdmin = '';
    orderItems.forEach(item => {
        orderItemsHtmlAdmin += `
            <p>
                <strong>Title:</strong> ${item.title} <br/>
                <strong>Quantity:</strong> ${item.qty} <br/>
                <strong>Price:</strong> ₹${item.price}
            </p>`;
    });

    // ✅ Format for User
    let orderTitles = orderItems.map(item => `• ${item.title} (${item.qty}x)`).join('<br/>');

    // 📤 Admin Email
    const adminMail = {
        sender: {
            email: 'biteboxtiffin@gmail.com',
            name: 'BiteBox'
        },
        to: [
            { email: 'studyyou40@gmail.com' },
            { email: 'tushargujjar35@gmail.com' },
        ],
        subject: 'New Order Received - BiteBox',
        htmlContent: `
            <h3>Order Received</h3>
            <p><strong>Order ID:</strong> ${orderId}</p>
            <p><strong>Payment Status:</strong> ${payStatus}</p>
            <h4>Items:</h4>
            ${orderItemsHtmlAdmin}
            <h4>Amount: ₹${amount}</h4>
            <h4>Shipping:</h4>
            <p>${userShipping.fullName}<br/>${userShipping.mobileNo}<br/>${userShipping.address}<br/>${userShipping.landmark}</p>
        `
    };

    // 📤 User Email
    const userMail = {
        sender: {
            email: 'biteboxtiffin@gmail.com',
            name: 'BiteBox'
        },
        to: [{ email: userEmail }],
        subject: 'Your Order is Confirmed 🎉 - BiteBox',
        htmlContent: `
          <div style="font-family: sans-serif; padding: 10px;">
              <h2>Hey ${userShipping.fullName},</h2>
              <p>Thanks for ordering from <strong>BiteBox</strong>! Your order has been confirmed ✅</p>
              
              <h4 style="margin-bottom: 5px;">Items:</h4>
              <p>${orderTitles}</p>

              <div style="margin-top: 20px;">
                  <a href="https://bitebox.site/track" style="
                      background-color: #FF4C29;
                      color: white;
                      padding: 10px 20px;
                      border-radius: 8px;
                      text-decoration: none;
                      font-weight: bold;
                      display: inline-block;
                      margin-bottom: 10px;
                  ">
                      Track Your Order
                  </a>
              </div>

              <p style="margin-top: 10px;">We’ll notify you when it’s out for delivery. Happy eating! 😋</p>
              <p><strong>— Team BiteBox</strong></p>
          </div>
        `
    };

    try {
        await Promise.all([
            apiInstance.sendTransacEmail(adminMail),
            apiInstance.sendTransacEmail(userMail)
        ]);
    } catch (error) {
        // Silent fail
    }
};

// ✅ Razorpay Checkout Handler
export const checkout = async (req, res) => {
    const { amount, cartItems, userShipping, userId } = req.body;

    const options = {
        amount: amount * 100,
        currency: "INR",
        receipt: `receipt_${Date.now()}`,
    };

    try {
        const order = await razorpay.orders.create(options);
        res.json({
            orderId: order.id,
            amount,
            cartItems,
            userShipping,
            userId,
            payStatus: "created",
        });
    } catch (error) {
        res.status(500).json({ message: "Error creating Razorpay order." });
    }
};

// ✅ Verify and Save Payment
export const verify = async (req, res) => {
    const {
        orderId,
        paymentId,
        signature,
        amount,
        orderItems,
        userId,
        userShipping,
    } = req.body;

    try {
        const orderConfirm = await Payment.create({
            orderId,
            paymentId,
            signature,
            amount,
            orderItems,
            userId,
            userShipping,
            orderTrack: "placed",
            payStatus: "paid",
        });

        await sendEmailNotification(orderConfirm);

        res.json({ message: "Payment successful.", success: true, orderConfirm });
    } catch (error) {
        res.status(500).json({ message: "Payment verification failed.", success: false });
    }
};

// ✅ Get Orders of Logged In User
export const userOrder = async (req, res) => {
    const userId = req.user._id.toString();
    try {
        const orders = await Payment.find({ userId }).sort({ orderDate: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch user orders." });
    }
};

// ✅ Get All Orders (Admin)
export const allOrders = async (req, res) => {
    try {
        const orders = await Payment.find().sort({ orderDate: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch all orders." });
    }
};

// ✅ Update Order by ID
export const updateOrderById = async (req, res) => {
    const id = req.params.id;
    try {
        const updatedOrder = await Payment.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedOrder) return res.status(404).json({ message: "Invalid Order ID" });
        res.json({ message: "Order updated successfully.", updatedOrder });
    } catch (error) {
        res.status(500).json({ message: "Failed to update order." });
    }
};
