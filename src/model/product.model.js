const mongoose = require('mongoose')
const Schema = mongoose.Schema

const ProductSchema = new  Schema({
    name:{
        type:String,
        unique:true,
        required:[true,"Name is required"],
        trim:true
    },
    description:{
        type:String,
        required:[true,"Description is required"],
        trim:true
    },
    price:{
        type:String,
        required:[true,"Price is required"],
        trim:true
    },
    image:{
        type:String,
        default:"hello.jpg"
    },
    public_id:{
        type:String,
        trim:true
    },
    color:[{
        type:String
    }],
    size:[{
        type:String
    }],
    isDeleted:{
        type:Boolean,
        default:false
    }

},{
    timestamps:true
})

const ProductModel = mongoose.model("product",ProductSchema)
module.exports=ProductModel