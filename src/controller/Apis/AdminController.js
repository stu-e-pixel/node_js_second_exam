const statuscode = require("../../utils/statuscode");
const User = require("../../model/user");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { name } = require("ejs");

class AdminController {
  async login(req, res) {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "user not fount",
        });
      }
      const isMatch = await bcryptjs.compare(password, user.password);
      if (!isMatch) {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "Invalid user cradencials",
        });
      }

      if (isMatch && user.role === "admin") {
        const token = await jwt.sign(
          {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
          },
          process.env.JWT_SECRET_KEY,
          { expiresIn: "1d" },
        );

        return res.status(statuscode.OK).json({
          success: true,
          message: "user login successfully",
          data: {
            id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
          },
          token: token,
        });
      } else {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "only admin can login",
        });
      }
    } catch (error) {
      return res.status(statuscode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async dashboard(req,res){
    try {
        return res.status(200).json({
        success: true,
        message: "welcome to admin dashboard",
        user: req.user,
      });

        
    } catch (error) {
        return res.status(statuscode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new AdminController();
