import mongoose, { mongo, Types } from "mongoose";

const roomsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    slug: {
        type: String,
        required: true,
        unique: true
    }
});

export default mongoose.model('Rooms', roomsSchema)