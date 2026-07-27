const User = require("../../model/user");
const bcryptjs = require("bcryptjs");
const cloudinary = require("../../config/cloudinary.config");
const statuscode = require("../../utils/statuscode");
const jwt = require("jsonwebtoken");

class AuthController {
  async signup(req, res) {
    try {
      const { name, email, password,phone } = req.body;
      const existingproduct = await User.findOne({ email });
      if (existingproduct) {
        if (req.file) {
          await cloudinary.uploader.destroy(req.file.filename);
        }
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "user already exist",
        });
      }

      const salt = 10;
      const hashedpassword = await bcryptjs.hash(password, salt);
      const user = new User({
        name: name,
        email: email,
        phone:phone,
        password: hashedpassword,
        
        
      });

      if (req.file) {
        user.profileimage = req.file.path;
        user.public_id = req.file.filename;
      }

      const data = await user.save();

      if (!data && data.lenght === 0) {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "Product is not created",
        });
      } else {
        return res.status(statuscode.OK).json({
          success: true,
          message: data,
        });
      }
    } catch (error) {
      return res.status(statuscode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async login(req, res) {
    try {
      const { name, email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "user already exist",
        });
      }

      const isMatch = await bcryptjs.compare(password, user.password);
      console.log("user password",password);
      
      console.log("Stored Password:",user.password);
      
        if (!isMatch) {
          return res.status(400).json({
            success: false,
            message: "Invalid credentials",
          });
        }

        const token= await jwt.sign({
            id:user._id,
            name:user.name,
            email:user.email,
            phone:user.phone,
            profileimage:user.profileimage
        },process.env.JWT_SECRET_KEY,{expiresIn:"1d"})

        return res.status(200).json({
          success: true,
          message: "Login successful",
          data:{
              id:user._id,
              name:user.name,
              email:user.email,
              phone:user.phone,
              profileimage:user.profileimage
          },
          token:token
        });

    } catch (error) {
      return res.status(statuscode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async dashboard(req,res){
        try {
            return res.status(statuscode.OK).json({
                success:true,
                message:"Welcome to dashboard",
                user:req.user
            })
            
        } catch (error) {
            return res.status(statuscode.SERVER_ERROR).json({
                success:false,
                message:"not fount dashboard"
            })
        }
    }
}

module.exports = new AuthController();
