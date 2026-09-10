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
        type:Number,
        required:[true,"Price is required"],
    },
    image:{
        type:String,
        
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