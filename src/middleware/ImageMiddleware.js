const upload = require('../../src/utils/multer')
const statuscode = require('../../src/utils/statuscode')

const imageVeryfy=(req,res,next)=>{
        upload.single('image')(req,res,(err)=>{
            if(err){
               return res.status(statuscode.NOT_FOUND).json({
                success:false,
                message:err.message
            })
            }
            next();
        })
    }

module.exports=imageVeryfy