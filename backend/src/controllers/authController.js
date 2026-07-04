import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {

        const {
            firstName,
            lastName,
            email,
            mobile,
            password,
            role
        } = req.body;

        // ===========================
        // Required Field Validation
        // ===========================
        if (
            !firstName ||
            !lastName ||
            !email ||
            !mobile ||
            !password ||
            !role
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        // ===========================
        // Name Validation
        // ===========================
        if (firstName.trim().length < 2) {
            return res.status(400).json({
                success: false,
                message: "First name must contain at least 2 characters."
            });
        }

        if (lastName.trim().length < 2) {
            return res.status(400).json({
                success: false,
                message: "Last name must contain at least 2 characters."
            });
        }

        // ===========================
        // Email Validation
        // ===========================
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email format."
            });
        }

        // ===========================
        // Mobile Validation
        // ===========================
        const mobileRegex = /^[6-9]\d{9}$/;

        if (!mobileRegex.test(mobile)) {
            return res.status(400).json({
                success: false,
                message: "Invalid mobile number."
            });
        }

        // ===========================
        // Password Validation
        // ===========================
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters long."
            });
        }

        // ===========================
        // Role Validation
        // ===========================
        const allowedRoles = [
            "ADMIN",
            "OWNER",
            "TECHNICIAN",
            "CUSTOMER"
        ];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user role."
            });
        }

        // ===========================
        // Duplicate Email Check
        // ===========================
        const existingEmail = await User.findOne({ email });

        if (existingEmail) {
            return res.status(400).json({
                success: false,
                message: "Email already registered."
            });
        }

        // ===========================
        // Duplicate Mobile Check
        // ===========================
        const existingMobile = await User.findOne({ mobile });

        if (existingMobile) {
            return res.status(400).json({
                success: false,
                message: "Mobile number already registered."
            });
        }

        // ===========================
        // Hash Password
        // ===========================
        const hashedPassword = await bcrypt.hash(password, 10);

        // ===========================
        // Create User
        // ===========================
        const user = await User.create({
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.toLowerCase().trim(),
            mobile,
            password: hashedPassword,
            role
        });

        return res.status(201).json({
            success: true,
            message: "User Registered Successfully",
            data: user
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

export const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        // ===========================
        // Required Fields
        // ===========================

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password are required."
            });
        }

        // ===========================
        // Find User
        // ===========================

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        // ===========================
        // Check Password
        // ===========================

        const isPasswordMatched = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordMatched) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials."
            });
        }

        // ===========================
        // Check Active Status
        // ===========================

        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                message: "Your account has been disabled."
            });
        }

        // ===========================
        // Generate JWT
        // ===========================

        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        // Remove password before sending response
        const userData = user.toObject();
        delete userData.password;

        return res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user: userData
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

};

export const getProfile = async (req, res) => {

    return res.status(200).json({
        success: true,
        user: req.user
    });

};