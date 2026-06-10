import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const UserSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true,
        },

        fullName: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
        },

        profileImageUrl: {
            type: String,
            default: "",
        },

        bookmarkedPolls: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Poll",
            },
        ],
    },
    { timestamps: true }
);






UserSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};



const User = mongoose.model("User", UserSchema);

export default User;