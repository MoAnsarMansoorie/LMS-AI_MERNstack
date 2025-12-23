import jwt from "jsonwebtoken"

const genToken = (userId) => {
    try {
        const token = jwt.sign({userId}, process.env.JWT_SECRET, {expiresIn: "7d"})
        console.log(`Token is generated`, token)
        
    } catch (error) {
        console.log(`Error in generating token`, error)
        return res.status(500).json({
            success: false,
            message: "Error in generating error",
            error
        })
    }
}

export default genToken;