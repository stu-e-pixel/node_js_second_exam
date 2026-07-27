const express = require('express')
const HomeController = require('../controller/HomeController')
const router  = express.Router()

router.use("/",HomeController.Home)


module.exports=router