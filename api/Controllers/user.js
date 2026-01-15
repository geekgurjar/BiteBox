import { User } from "../Models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import SibApiV3Sdk from "sib-api-v3-sdk";

// Initialize Brevo (Sendinblue)
const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
const defaultClient = SibApiV3Sdk.ApiClient.instance;
const apiKey = defaultClient.authentications['api-key'];
apiKey.apiKey = process.env.BREVO_API_KEY;

// Utility: Generate 6-digit offer code
const generateOfferCode = () => Math.floor(100000 + Math.random() * 900000).toString();

// ==========================
// ✅ REGISTER CONTROLLER
// ==========================
const register = async (req, res) => {
  const { name, email, password, coin, isGoogle } = req.body;

  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ success: false, message: "Email already exists" });

    if (!isGoogle && (!password || password.length < 6)) {
      return res.status(400).json({ success: false, message: "Please enter a strong password" });
    }

    const hashPass = isGoogle ? "NA" : await bcrypt.hash(password, 10);

    const userCount = await User.countDocuments();
    const offerCode = generateOfferCode();

    user = await User.create({
      name,
      email,
      password: hashPass,
      authType: isGoogle ? "google" : "normal",
      coin: coin || 0, // initialize coin if not sent
    });

    // Prepare email content
    let htmlContent = `
      <h1>Hello ${user.name},</h1>
      <p>Welcome to <strong>BiteBox</strong> - your personalized tiffin and food delivery partner!</p>
    `;

    if (userCount < 50) {
      htmlContent += `
        <h4>🎉 Congratulations! You are user number ${userCount}.</h4>
        <p>You are eligible for our exclusive offer: <strong>Order above Rs.200 and get a free pizza!</strong></p>
        <p>Your offer code: <strong>${offerCode}</strong></p>
      `;
    }

    // Send email
    const emailData = {
      to: [{ email: user.email, name: user.name }],
      sender: { email: "biteboxtiffin@gmail.com", name: "BiteBox" },
      subject: "Thanks For Registration",
      htmlContent,
    };

    apiInstance.sendTransacEmail(emailData)
      .then(() => console.log("Registration email sent successfully"))
      .catch((error) => console.error("Email sending error:", error));

    return res.status(201).json({
      success: true,
      message: "User registration successful",
      user,
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================
// ✅ LOGIN CONTROLLER
// ==========================
const login = async (req, res) => {
  const { email, password, isGoogle } = req.body;

  try {
    // Normalize the email (for case insensitivity) but always use the actual email
    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (isGoogle) {
      // If the user exists and is registered via Google, allow login
      if (user.authType !== "google") {
        return res.status(403).json({ success: false, message: "This email is registered via password. Please login using password." });
      }
    } else {
      // For normal login (password-based), ensure that user is registered via password
      if (user.authType !== "normal") {
        return res.status(403).json({ success: false, message: "This email is registered via Google. Please login using Google." });
      }

      // Compare the provided password with the stored hash
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ success: false, message: "Invalid Credentials" });
      }
    }

    // Ensure the coin value is initialized
    if (user.coin === undefined || user.coin === null) {
      user.coin = 0;
      await user.save();
    }

    // Generate JWT token for authenticated user
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || "#$%@()", {
      expiresIn: "365d",
    });

    return res.status(200).json({
      success: true,
      message: `Welcome ${user.name}`,
      token,
      user: {
        name: user.name,
        email: user.email,
        coin: user.coin,
      },
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================
// ✅ GOOGLE AUTH (ONLY LOGIN FOR EXISTING USERS)
// ==========================
// Google Authentication Controller
const googleAuth = async (req, res) => {
    try {
      // Logging the incoming request data to check the email coming from the frontend
      console.log("Google Auth Request Data:", req.body);
  
      const { email, name, avatar } = req.body;
  
      // Normalize email to avoid any formatting issues
      const normalizedEmail = email.trim().toLowerCase();
  
      // Log the normalized email to ensure it's properly formatted
      console.log("Normalized Email:", normalizedEmail);
  
      // Check if the user already exists in the database
      let user = await User.findOne({ email: normalizedEmail });
  
      if (!user) {
        // If the user does not exist, create a new one with the correct email format
        user = await User.create({
          name: name || normalizedEmail.split("@")[0],  // Use the actual name or the email username
          email: normalizedEmail,                       // Store the normalized email
          avatar: avatar || "",                        // Optionally save avatar if provided
          password: "google-auth-default",             // Placeholder password
          authType: "google",                          // Mark as Google authentication
          coin: 0,                                     // Initialize coin value
        });
        console.log("New User Created:", user);  // Log new user creation
      }
  
      // Log user details on successful Google auth
      console.log("Google Authenticated User: ", { email: user.email, name: user.name });
  
      // Generate 6-digit offer code (similar to register)
      const offerCode = generateOfferCode();
  
      // Prepare email content
      let htmlContent = `
  <h1>Hello ${user.name},</h1>
  <p>Welcome to <strong>BiteBox</strong> - your personalized tiffin and food delivery partner!</p>
  <a href="https://bitebox.site" style="display: inline-block; padding: 10px 20px; background-color: #e63946; color: white; text-decoration: none; font-weight: bold; border-radius: 5px; text-align: center;">
    Visit BiteBox
  </a>
`;

  
      const userCount = await User.countDocuments();
      if (userCount < 50) {
        htmlContent += `
          <h4>🎉 Congratulations! You are user number ${userCount}.</h4>
          <p>You are eligible for our exclusive offer: <strong>Order above Rs.200 and get a free pizza!</strong></p>
          <p>Your offer code: <strong>${offerCode}</strong></p>
        `;
      }
  
      // Send welcome email using Brevo
      const emailData = {
        to: [{ email: user.email, name: user.name }],
        sender: { email: "biteboxtiffin@gmail.com", name: "BiteBox" },
        subject: "Thanks For Choosing BiteBox",
        htmlContent,
      };
  
      // Send email
      apiInstance.sendTransacEmail(emailData)
        .then(() => console.log("Registration email sent successfully"))
        .catch((error) => console.error("Email sending error:", error));
  
      // Generate JWT token for authenticated user
      const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET || "#$%@()",
        { expiresIn: "365d" }
      );
  
      return res.status(200).json({
        success: true,
        message: `BiteBox `,
        token,
        user: {
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          coin: user.coin,
        },
      });
  
    } catch (error) {
      console.log("Error in Google Auth:", error);  // Log error if any
      return res.status(500).json({ success: false, message: error.message });
    }
  };
  
  




  
  
  

// ==========================
// ✅ ALL USERS CONTROLLER
// ==========================
const users = async (req, res) => {
  try {
    const allUsers = await User.find().sort({ createdAt: -1 });
    return res.status(200).json(allUsers);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================
// ✅ PROFILE CONTROLLER
// ==========================
const profile = async (req, res) => {
  return res.status(200).json({ user: req.user });
};

// ==========================
// ✅ EXPORT CONTROLLERS
// ==========================
export {
  register,
  login,
  googleAuth,
  users,
  profile,
};
