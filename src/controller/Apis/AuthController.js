const User = require("../../model/user");
const bcryptjs = require("bcryptjs");
const cloudinary = require("../../config/cloudinary.config");
const statuscode = require("../../utils/statuscode");
const jwt = require("jsonwebtoken");
const Otp = require("../../model/otp");
const sendemailVerification = require("../../utils/sendEmail");

class AuthController {
  async signup(req, res) {
    try {
      const { name, email, password, phone } = req.body;
      const existingUser = await User.findOne({ email });
      if (existingUser) {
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
        phone: phone,
        password: hashedpassword,
      });

      if (req.file) {
        user.image = req.file.path;
        user.public_id = req.file.filename;
      }

      const data = await user.save();
      await sendemailVerification(req, data);

      if (!data && data.length === 0) {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "Product is not created",
        });
      } else {
        return res.status(statuscode.OK).json({
          success: true,
          message:
            "user created succesfully otp sent in email for verification",
          data: data,
        });
      }
    } catch (error) {
      return res.status(statuscode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async verify(req, res) {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and OTP",
      });
    }

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: "User does not exist",
      });
    }

    if (existingUser.isVerified) {
      return res.status(400).json({
        success: false,
        message: "This email is already verified",
      });
    }

    // Find latest OTP
    const emailVerification = await Otp.findOne({
      userId: existingUser._id,
    }).sort({ created_At: -1 });

    if (!emailVerification) {
      await sendemailVerification(req, existingUser);

      return res.status(400).json({
        success: false,
        message: "OTP not found, new OTP sent to your email",
      });
    }

    // Check OTP
    if (String(emailVerification.otp) !== String(otp)) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // Check expiration
    const currentTime = Date.now();

    const createdTime =
      emailVerification.created_At.getTime();

    const expirationTime =
      createdTime + 15 * 60 * 1000;

    console.log("OTP DEBUG:", {
      currentTime: new Date(currentTime),
      createdTime: new Date(createdTime),
      expirationTime: new Date(expirationTime),
      otpFromDB: emailVerification.otp,
      otpFromUser: otp,
    });

    if (currentTime > expirationTime) {
      await Otp.deleteOne({
        _id: emailVerification._id,
      });

      await sendemailVerification(
        req,
        existingUser
      );

      return res.status(400).json({
        success: false,
        message: "OTP expired, new OTP sent to your email",
      });
    }

    // Verify user
    existingUser.isVerified = true;

    await existingUser.save();

    // Delete OTP
    await Otp.deleteMany({
      userId: existingUser._id,
    });

    return res.status(200).json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (error) {
    console.error("Verify OTP error:", error);

    return res.status(500).json({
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
      console.log("user password", password);

      console.log("Stored Password:", user.password);

      if (!isMatch) {
        return res.status(400).json({
          success: false,
          message: "Invalid credentials",
        });
      }

      if (!user.isVerified) {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "user is not verified",
        });
      }

      const token = await jwt.sign(
        {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          image: user.image,
          role: user.role,
        },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "1d" },
      );

      return res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          image: user.image,
          role: user.role,
          isVerified: user.isVerified,
          isActive: user.isActive,
        },
        token: token,
      });
    } catch (error) {
      return res.status(statuscode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async dashboard(req, res) {
    try {
      return res.status(statuscode.OK).json({
        success: true,
        message: "Welcome to dashboard",
        user: req.user,
      });
    } catch (error) {
      return res.status(statuscode.SERVER_ERROR).json({
        success: false,
        message: "not found dashboard",
      });
    }
  }

  async logout(req, res) {
    try {
      res.clearCookie("token");
      return res.redirect("/login");
    } catch (error) {
      console.log(error);
    }
  }

  async resendOTP(req, res) {
    try {
      const { email } = req.body;

      console.log("RESEND OTP EMAIL:", email);

      if (!email) {
        return res.status(statuscode.BAD_REQUEST).json({
          status: false,
          message: "Email is required",
        });
      }

      const user = await User.findOne({ email });

      console.log("RESEND OTP USER:", user);

      if (!user) {
        return res.status(statuscode.NOT_FOUND).json({
          status: false,
          message: "User not found",
        });
      }

      console.log("USER VERIFIED:", user.isVerified);

      if (user.isVerified) {
        return res.status(statuscode.BAD_REQUEST).json({
          status: false,
          message: "User is already verified",
        });
      }

      console.log("Deleting old OTP...");

      await Otp.deleteMany({
        userId: user._id,
      });

      console.log("Old OTP deleted");

      console.log("Sending new OTP...");

      await sendemailVerification(req, user);

      console.log("New OTP sent");

      return res.status(statuscode.OK).json({
        status: true,
        message: "New OTP sent successfully to your email",
      });
    } catch (error) {
      console.error("RESEND OTP ERROR:", error);

      return res.status(statuscode.SERVER_ERROR).json({
        status: false,
        message: error.message,
      });
    }
  }

  async getAllUsers(req, res) {
    try {
      const admin = await User.findById(req.user.id);

      if (!admin) {
        return res.status(statuscode.NOT_FOUND).json({
          status: false,
          message: "Admin not found",
        });
      }

      if (admin.role !== "admin") {
        return res.status(statuscode.FORBIDDEN).json({
          status: false,
          message: "Only admin can view users",
        });
      }

      const users = await User.find({
        role: "user",
      }).select("-password -secretKey");

      return res.status(statuscode.OK).json({
        status: true,
        message: "Users fetched successfully",
        data: users,
      });
    } catch (error) {
      return res.status(statuscode.SERVER_ERROR).json({
        status: false,
        message: error.message,
      });
    }
  }

  async profile(req, res) {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(statuscode.NOT_FOUND).json({
        status: false,
        message: "User not found",
      });
    }

    return res.status(statuscode.OK).json({
      status: true,
      user,
    });
  } catch (error) {
    return res.status(statuscode.SERVER_ERROR).json({
      status: false,
      message: error.message,
    });
  }
}
}

module.exports = new AuthController();
