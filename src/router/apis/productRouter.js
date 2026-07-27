const express = require('express')
const router = express.Router()
const ProductController = require('../../controller/Apis/ProductController')
const upload = require('../../utils/multer')

router.post("/create-product",upload.single('image'),ProductController.createproduct)
router.get("/products",ProductController.getAllStudent)
router.get("/search",ProductController.searchproduct)
router.get("/filter",ProductController.filterproduct)
router.get("/products/:id",ProductController.getproductbyid)
router.put("/products/update/:id",upload.single('image'),ProductController.updateproduct)
router.delete("/products/delete/:id",ProductController.deleteproduct)

module.exports=router