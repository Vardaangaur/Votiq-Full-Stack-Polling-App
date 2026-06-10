import mongoose from "mongoose";
import User from "../models/User.js";
import dotenv from "dotenv";

dotenv.config();

const deleteUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const result = await User.deleteMany({});

        console.log("Users deleted:", result.deletedCount);

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.log("Error deleting users:", error);
        process.exit(1);
    }
};

deleteUser();