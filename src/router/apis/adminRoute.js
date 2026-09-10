const express = require('express')
const router = express.Router()
const AuthMiddleware=require('../../middleware/AuthMiddleware')
const AdminController = require('../../controller/Apis/AdminController')
const Validation = require('../../validate/index')
const UserAuthValidation = require('../../validate/userSchema')


router.post("/login",Validation.validate(UserAuthValidation.login),AdminController.login)








module.exports=router