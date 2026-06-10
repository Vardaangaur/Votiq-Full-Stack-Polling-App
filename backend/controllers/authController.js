import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const generateToken = (userId) => {
    return jwt.sign(
        { userId }, // FIX: consistent naming
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );
};

export const registerUser = async (req, res) => {
    console.log("REGISTER HIT");
    console.log(req.body);

    const { fullName, username, email, password, profileImageUrl } = req.body;

    if (!fullName || !username || !email || !password) {
        return res.status(400).json({ message: "All fields required" });
    }

    const usernameRegex = /^[a-zA-Z0-9_]{3,15}$/;

    if (!usernameRegex.test(username)) {
        return res.status(400).json({
            message: "Username must be 3–15 characters and can include letters, numbers, and underscore"
        });
    }

    try {
        const existingUser = await User.findOne({
            $or: [{ email }, { username }]
        });

        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            fullName,
            username,
            email,
            password: hashedPassword,
            profileImageUrl: profileImageUrl || ""
        });

        const userData = user.toObject();
        delete userData.password;

        return res.status(201).json({
            id: user._id,
            user: userData,
            token: generateToken(user._id),
        });

    } catch (error) {
        console.log("REGISTER ERROR FULL:", error);
        return res.status(500).json({
            message: "Error in registering user",
            error: error.message
        });
    }
};

export const loginUser = async (req, res) => {
    
    const { email, password } = req.body;

    console.log("LOGIN HIT");
    console.log("REQ BODY:", req.body);

    if (!email || !password) {
        return res.status(400).json({
            message: "All fields required"
        });
    }

    try {
        const user = await User.findOne({ email });

        console.log("USER FOUND:", user ? "YES" : "NO");

        if (!user) {
            return res.status(400).json({
                message: "Invalid credentials (user not found)"
            });
        }

        console.log("INPUT PASSWORD:", JSON.stringify(password));
        console.log("DB PASSWORD:", user.password);

        const isMatch = await bcrypt.compare(password, user.password);

        console.log("PASSWORD MATCH RESULT:", isMatch);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid credentials (password mismatch)"
            });
        }

        const userData = user.toObject();
        delete userData.password;

        return res.status(200).json({
            success: true,
            id: user._id,
            user: {
                ...userData,
                totalPollsCreated: 0,
                totalPollsVotes: 0,
                totalPollsBookmarked: 0,
            },
            token: generateToken(user._id),
        });

    } catch (error) {
        console.log("LOGIN ERROR:", error);

        return res.status(500).json({
            message: "Server error during login",
            error: error.message
        });
    }
};

export const getUserInfo = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select("-password"); // FIX

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const userInfo = {
            ...user.toObject(),
            totalPollsCreated: 0,
            totalPollsVotes: 0,
            totalPollsBookmarked: 0,
        };

        res.status(200).json(userInfo);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching user info",
            error: error.message
        });
    }
};