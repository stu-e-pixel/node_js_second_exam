const Product = require('../../model/product.model')
const statuscode= require('../../utils/statuscode')
const cloudinary = require('../../config/cloudinary.config')

class ProductController{
    async createproduct(req,res){

        try {
            const {name,description,price,color,size,}=req.body
        const existingproduct = await Product.findOne({name})
        if(existingproduct){
            if(req.file){
                cloudinary.uploader.destroy(req.file.filename)
            }
            return res.status(statuscode.NOT_FOUND).json({
                success:false,
                message:"Product already exists"
            })
        }

        const ProductData = new Product({
            name:name,
            description:description,
            price:price,
            color:color,
            size:size,

        })

        if(req.file){
            ProductData.image=req.file.path,
            ProductData.public_id=req.file.filename
        }

        const data = await ProductData.save()
        if(!data){
            return res.status(statuscode.NOT_FOUND).json({
                success:false,
                message:"Product is not created",

            })
        }else{
            return res.status(statuscode.OK).json({
                success:true,
                message:data
            })
        }
            
        } catch (error) {
            return res.status(statuscode.SERVER_ERROR).json({
                success:false,
                message:error.message
            })
        }
        

    }

    async getAllStudent(req,res){
        try {

            const productdata = await Product.find({
                isDeleted:false
            })
            if(!productdata && productdata.length===0){
                return res.status(statuscode.NOT_FOUND).json({
                    success:false,
                    message:"No product found"
                })
            }else{
                return res.status(statuscode.OK).json({
                    success:false,
                    totalproduct:productdata.length,
                    data:productdata

                })
            }
            
        } catch (error) {
            return res.status(statuscode.NOT_FOUND).json({
                success:false,
                message:error.message
            })
        }
    }

    async searchproduct(req,res){
        try {
            const {name}=req.query

            const productdata = await Product.find({
                name:{$regex:name,$options:"i"}
            })

            if(!productdata && productdata.length===0){
                return res.status(statuscode.NOT_FOUND).json({
                    success:false,
                    message:"no product available"
                })
            }else{
                return res.status(statuscode.OK).json({
                    success:true,
                    data:productdata
                })
            }
            
        } catch (error) {
            return res.status(statuscode.NOT_FOUND).json({
                success:false,
                message:error.message
            })
        }
    }

    async filterproduct(req,res){
        try {
            
            const {name,price}=req.query
            const filter = {}

            if(name){
                filter.name=name
            }
            if(price){
                filter.price=price
            }

            const productdata = await Product.find(filter)

            if(!productdata && productdata.length===0){
                return res.status(statuscode.NOT_FOUND).json({
                    success:false,
                    message:"no product available"
                })
            }else{
                return res.status(statuscode.OK).json({
                    success:true,
                    data:productdata
                })
            }




        } catch (error) {
            return res.status(statuscode.NOT_FOUND).json({
                success:false,
                message:error.message
            })
        }
    }

    async getproductbyid(req,res){
        try {
            const id = req.params.id
            const productdata = await Product.findById({
                _id:id,
                isDeleted:false
            })

            if(!productdata && productdata.length===0){
                return res.status(statuscode.NOT_FOUND).json({
                    success:false,
                    message:"no product available"
                })
            }else{
                return res.status(statuscode.OK).json({
                    success:true,
                    data:productdata
                })
            }


            
        } catch (error) {
            return res.status(statuscode.NOT_FOUND).json({
                success:false,
                message:error.message
            })
        }
    }

    async updateproduct(req,res){
        try {
            const id = req.params.id;
            const {name,description,price,color,size} = req.body
            const productdatabyid = await Product.findById(id)

            let image = productdatabyid.image;
            let public_id = productdatabyid.public_id


            if(req.file){
                if(productdatabyid.public_id){
                    await cloudinary.uploader.destroy(productdatabyid.public_id)
                }

                image = req.file.path;
                public_id= req.file.filename
            }

            const productdata = await Product.findByIdAndUpdate(
                {
                    _id:id,
                    isDeleted:false
                },
                {name,description,price,image,color,size},
                {new:true}
            )

            if(!productdata && productdata.length===0){
                return res.status(statuscode.NOT_FOUND).json({
                    success:false,
                    message:"no product available"
                })
            }else{
                return res.status(statuscode.OK).json({
                    success:true,
                    data:productdata
                })
            }


            
        } catch (error) {
            return res.status(statuscode.NOT_FOUND).json({
                success:false,
                message:error.message
            })
        }
    }

    async deleteproduct(req,res){
        try {
            const id = req.params.id;
            const productdata = await Product.findByIdAndUpdate(
                id,
                {isDeleted:true},
                {new : true}
            )

            if(productdata.image){
                if(productdata.public_id){
                    await cloudinary.uploader.destroy(productdata.public_id)
                }
            }

            if(!productdata && productdata.length===0){
                return res.status(statuscode.NOT_FOUND).json({
                    success:false,
                    message:"no product available"
                })
            }else{
                return res.status(statuscode.OK).json({
                    success:true,
                    message:"product deleted succefully"
                })
            }
            
        } catch (error) {
            return res.status(statuscode.NOT_FOUND).json({
                success:false,
                message:error.message
            })
        }
    }

}

module.exports= new ProductController()