import mongoose, { Types } from "mongoose";

interface IUser {
    lastName: string;
    firstName: string;
    email: string;
    password: string
};

const userSchema = new mongoose.Schema({
    lastName: {
        type: String,
        required: true
    },

    firstName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: true
    },
}, {
    timestamps: true
});

export default mongoose.model<IUser>('User', userSchema);