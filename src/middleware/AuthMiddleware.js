const jwt = require('jsonwebtoken')
const User = require('../model/user')
const  statuscode = require('../utils/statuscode')

class AuthMiddleware{

    static async verifyToken(req,res,next){
        try {
            const token = req.headers.authorization;
        if(!token || !token.startsWith("Bearer ")){
            return res.status(statuscode.NOT_FOUND).json({
                success:false,
                message:"no token provided"
            })
        }

        const cleanToken = token.split(" ")[1];
        const decoded = jwt.verify(cleanToken,process.env.JWT_SECRET_KEY)
        const user = await User.findById(decoded.id)
        if(!user){
            return res.status(statuscode.NOT_FOUND).json({
                success:false,
                message:"user not found"
            }) 
        }

        req.user={
            id:user._id,
            name:user.name,
            email:user.email,
        }
        next()
        } catch (error) {
            return res.status(statuscode.SERVER_ERROR).json({
                success:false,
                message:"Invalid or expired token"
            })
        }
    }

}

module.exports=AuthMiddleware