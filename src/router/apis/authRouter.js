const express = require('express')
const router = express.Router()
const Validation = require('../../validate/index')
const UserAuthValidation = require('../../validate/userSchema')
const AuthController = require('../../controller/Apis/AuthController')
const upload = require('../../utils/multer')
const AuthMiddleware = require("../../middleware/AuthMiddleware")

router.post("/signup",Validation.validate(UserAuthValidation.signup),upload.single('profileimage'),AuthController.signup)
router.post("/login",Validation.validate(UserAuthValidation.login),AuthController.login)
router.get("/dashboard",AuthMiddleware.verifyToken,AuthController.dashboard)



module.exports=router