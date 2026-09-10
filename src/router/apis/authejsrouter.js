const express = require('express')
const router = express.Router()
const AuthejsController = require('../../controller/Apis/AuthejsController')
const AuthCheck = require('../../middleware/Auth')
const Authadmin = require('../../middleware/AuthAdmin')


router.get("/register",AuthejsController.register)
router.post("/register/create",AuthejsController.createregister)
router.get("/login",AuthejsController.login)
router.post("/login/create",AuthejsController.createlogin)
router.get("/admin/dashboard",Authadmin,AuthCheck,AuthejsController.CheckAuth,AuthejsController.dashboard)
router.get("/logout",AuthCheck,AuthejsController.CheckAuth,AuthejsController.logout)




module.exports=router