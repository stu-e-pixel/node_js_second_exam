const express = require('express')
const router = express.Router()
const Validation = require('../../validate/index')
const UserAuthValidation = require('../../validate/userSchema')
const AuthController = require('../../controller/Apis/AuthController')
const upload = require('../../utils/multer')
const AuthMiddleware = require("../../middleware/AuthMiddleware")
const imageVeryfy  = require('../../middleware/ImageMiddleware')

router.post("/signup",imageVeryfy,Validation.validate(UserAuthValidation.signup),AuthController.signup)
router.post("/verify",AuthController.verify)
router.post("/login",Validation.validate(UserAuthValidation.login),AuthController.login)
router.get("/dashboard",AuthMiddleware.verifyToken,AuthController.dashboard)
router.get("/logout",AuthMiddleware.verifyToken,AuthController.logout)
router.post("/resend-otp", AuthController.resendOTP);
router.get("/all-users",AuthMiddleware,AuthController.getAllUsers);
router.get("/profile",AuthMiddleware.verifyToken,AuthController.profile)



module.exports=router