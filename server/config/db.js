import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("Mongo Connected!");
    } catch (e) {
        console.error(e);
    }
};
