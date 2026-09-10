const { ref, required } = require('joi')
const mongoose = require('mongoose')
const Schema = mongoose.Schema


const OtpSchema=mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"user",required:true},
    otp:{type:String,required:true},
    created_At:{type:Date,default:Date.now(),expires:"15m"}
})

const OtpModel = mongoose.model("opt",OtpSchema)
module.exports=OtpModel