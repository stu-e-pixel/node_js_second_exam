const express = require('express')
const router = express.Router()
const ProductController = require('../../controller/Apis/ProductController')
const upload = require('../../utils/multer')
const AuthMiddleware = require('../../middleware/AuthMiddleware')
const Validation = require('../../validate/index')
const Productschemavalidation = require('../../validate/productSchema')
// const ImageMiddleware = require('../../middleware/ImageMiddleware')
const RoleMiddleware = require("../../middleware/RoleMiddlewares")

router.post(
  "/create-product",
  AuthMiddleware.verifyToken,
  RoleMiddleware("admin"),
  upload.single("image"),
  ProductController.createproduct
);
router.get("/products",ProductController.getAllStudent)
router.get("/search",AuthMiddleware.verifyToken,ProductController.searchproduct)
router.get("/filter",AuthMiddleware.verifyToken,ProductController.filterproduct)
router.get("/products/:id",ProductController.getproductbyid)
router.put("/products/update/:id",AuthMiddleware.verifyToken,RoleMiddleware("admin"),Validation.validate(Productschemavalidation.createproduct),upload.single('image'),ProductController.updateproduct)
router.delete("/products/delete/:id",AuthMiddleware.verifyToken,RoleMiddleware("admin"),ProductController.deleteproduct)
router.delete("/products/delete/:id",AuthMiddleware.verifyToken,RoleMiddleware("admin"),ProductController.forceDeleteProduct);
router.patch("/products/delete/:id",AuthMiddleware.verifyToken,RoleMiddleware("admin"),ProductController.RestoredeleteProduct)

module.exports=router