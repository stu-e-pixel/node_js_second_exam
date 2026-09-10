const Product = require("../../model/product.model");
const statuscode = require("../../utils/statuscode");
const cloudinary = require("../../config/cloudinary.config");

class ProductController {
  async createproduct(req, res) {
    try {
      let { name, description, price, color, size } = req.body;

      // Convert JSON string to array
      try {
        color = JSON.parse(color);
        size = JSON.parse(size);
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: "Invalid color or size format",
        });
      }

      const existingproduct = await Product.findOne({ name });

      if (existingproduct) {
        if (req.file) {
          await cloudinary.uploader.destroy(req.file.filename);
        }

        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "Product already exists",
        });
      }

      const ProductData = new Product({
        name,
        description,
        price,
        color,
        size,
      });

      console.log("REQ FILE:", req.file);

      if (req.file) {
        console.log("IMAGE PATH:", req.file.path);
        console.log("IMAGE FILENAME:", req.file.filename);

        ProductData.image = req.file.path;
        ProductData.public_id = req.file.filename;
      }

      const data = await ProductData.save();

      console.log("SAVED PRODUCT:", data);

      return res.status(statuscode.OK).json({
        success: true,
        message: "product created succefully",
        data: data,
      });
    } catch (error) {
      console.error("CREATE PRODUCT ERROR:", error);

      return res.status(statuscode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getAllStudent(req, res) {
  try {
    const { name, minprice, maxprice } = req.query;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const query = {
      isDeleted: false,
    };

    // Search by product name
    if (name) {
      query.name = {
        $regex: name,
        $options: "i",
      };
    }

    // Price filter
    if (minprice || maxprice) {
      query.price = {};

      if (minprice) {
        query.price.$gte = Number(minprice);
      }

      if (maxprice) {
        query.price.$lte = Number(maxprice);
      }
    }

    const productdata = await Product.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip);

    const totalproduct = await Product.countDocuments(query);

    if (productdata.length === 0) {
      return res.status(statuscode.NOT_FOUND).json({
        success: false,
        message: "No product found",
      });
    }

    return res.status(statuscode.OK).json({
      success: true,
      totalproduct: totalproduct,
      data: productdata,
      currentpage: page,
      totalpage: Math.ceil(totalproduct / limit),
    });
  } catch (error) {
    return res.status(statuscode.SERVER_ERROR).json({
      success: false,
      message: error.message,
    });
  }
}

  async searchproduct(req, res) {
    try {
      const { name } = req.query;

      const productdata = await Product.find({
        name: { $regex: name, $options: "i" },
      });

      if (!productdata && productdata.length === 0) {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "no product available",
        });
      } else {
        return res.status(statuscode.OK).json({
          success: true,
          data: productdata,
        });
      }
    } catch (error) {
      return res.status(statuscode.NOT_FOUND).json({
        success: false,
        message: error.message,
      });
    }
  }

  async filterproduct(req, res) {
    try {
      const { name, price } = req.query;
      const filter = {};

      if (name) {
        filter.name = name;
      }
      if (price) {
        filter.price = price;
      }

      const productdata = await Product.find(filter);

      if (!productdata && productdata.length === 0) {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "no product available",
        });
      } else {
        return res.status(statuscode.OK).json({
          success: true,
          data: productdata,
        });
      }
    } catch (error) {
      return res.status(statuscode.NOT_FOUND).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getproductbyid(req, res) {
    try {
      const id = req.params.id;
      const productdata = await Product.findById({
        _id: id,
        isDeleted: false,
      });

      if (!productdata && productdata.length === 0) {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "no product available",
        });
      } else {
        return res.status(statuscode.OK).json({
          success: true,
          data: productdata,
        });
      }
    } catch (error) {
      return res.status(statuscode.NOT_FOUND).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateproduct(req, res) {
    try {
      const id = req.params.id;
      const { name, description, price, color, size } = req.body;
      const productdatabyid = await Product.findById(id);

      let image = productdatabyid.image;
      let public_id = productdatabyid.public_id;

      if (req.file) {
        if (productdatabyid.public_id) {
          await cloudinary.uploader.destroy(productdatabyid.public_id);
        }

        image = req.file.path;
        public_id = req.file.filename;
      }

      const productdata = await Product.findByIdAndUpdate(
        {
          _id: id,
          isDeleted: false,
        },
        { name, description, price, image, color, size },
        { new: true },
      );

      if (!productdata && productdata.length === 0) {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "no product available",
        });
      } else {
        return res.status(statuscode.OK).json({
          success: true,
          data: productdata,
        });
      }
    } catch (error) {
      return res.status(statuscode.NOT_FOUND).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteproduct(req, res) {
    try {
      const id = req.params.id;
      const productdata = await Product.findByIdAndUpdate(
        id,
        { isDeleted: true },
        { new: true },
      );

      if (productdata.image) {
        if (productdata.public_id) {
          await cloudinary.uploader.destroy(productdata.public_id);
        }
      }

      if (!productdata && productdata.length === 0) {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "no product available",
        });
      } else {
        return res.status(statuscode.OK).json({
          success: true,
          message: "product deleted succefully",
        });
      }
    } catch (error) {
      return res.status(statuscode.NOT_FOUND).json({
        success: false,
        message: error.message,
      });
    }
  }

  async forceDeleteProduct(req, res) {
    try {
      const id = req.params.id;
      const productbyid = await Product.findByIdAndDelete(id);
      if (!productbyid) {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "product is not found",
        });
      } else {
        if (productbyid.image) {
          await cloudinary.uploader.destroy(productbyid.public_id);
        }
        return res.status(statuscode.OK).json({
          success: true,
          message: "product deleted succefully",
        });
      }
    } catch (error) {
      res.status(statuscode.NOT_FOUND).json({
        success: false,
        message: error.message,
      });
    }
  }
  async RestoredeleteProduct(req, res) {
    try {
      const id = req.params.id;
      const productbyid = await Product.findByIdAndUpdate(id, {
        isDeleted: false,
      });
      if (!productbyid) {
        return res.status(statuscode.NOT_FOUND).json({
          success: false,
          message: "product is not found",
        });
      } else {
        return res.status(statuscode.OK).json({
          success: true,
          message: "product is deleted succesfully",
        });
      }
    } catch (error) {
      return res.status(statuscode.NOT_FOUND).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new ProductController();
