import User from "../models/userModel.js"
import bcrypt from "bcryptjs"
import validator from "validator"
import genToken from "../utils/token.js"

export const registerUserController = async (req, res) => {
    try {
        const {name, email, password, role} = req.body

        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                success: false,
                message: "User already exist"
            })
        }

        if(!validator.isEmail){
            return res.status(400).json({
                success: false,
                message: "Please enter valid email"
            })
        }

        if(password.length < 8){
            return res.status(400).json({
                success: false,
                message: "Password must be 8 character"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        let user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        const token = await genToken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Strict",
            maxAge: 7*24*60*60*1000
        });

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            user,
            token
        });
        
    } catch (error) {
        console.log(`Error in server register error`, error)
        return res.status(500).json({
            success: false,
            message: "Error in registering user",
            error
        })
    }
}

export const loginUserController = async (req, res) => {
    try {
        const {email, password} = req.body

        let user = await User.findOne({email})
        if(!user){
            return res.status(404).json({
                success: false,
                message: "User does not exist"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        const token = await genToken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Strict",
            maxAge: 7*24*60*60*1000
        });

        return res.status(200).json({
            success: true,
            message: "User loggedIn successfully",
            user,
            token
        });
        
    } catch (error) {
        console.log(`Error in server login error`, error)
        return res.status(500).json({
            success: false,
            message: "Error in logging user",
            error
        })
    }
}

export const logoutUserController = async (req, res) => {
    try {
        await res.clearCookie("token");
        return res.status(200).json({
            success: false,
            message: "LogOut user successfully"
        })
        
    } catch (error) {
        console.log(`Error in server logout error`, error)
        return res.status(500).json({
            success: false,
            message: "Error in loggingOut user",
            error
        })
    }
}