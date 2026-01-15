import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        default: "NA" // in case of Google Auth
    },
    avatar: {
        type: String,
        default: "" // optional field for Google users
    },
    coin: {
        type: Number,
        default: 0,
    },
    authType: {
        type: String,
        enum: ['normal', 'google'],
        default: 'normal'
    }
}, { timestamps: true });

export const User = mongoose.model("User", userSchema);
