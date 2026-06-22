import express from "express";
import Product from "../models/Product.js";
import upload from "../middleware/upload.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const products = await Product.find({}).populate("categories");
    return res.status(200).json(products);
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server Error",
    });
  }
});

router.post("/add-product", protect, admin, upload.single("image"), async (req, res) => {
  try {

    const {
      productName,
      description,
      price,
      categories,
    } = req.body;

    const image = req.file.path;

    const newProduct = new Product({
      productName,
      image,
      description,
      price,
      categories,
    });

    await newProduct.save();

    return res.status(200).json({
      message: "Product Added Successfully",
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      message: "Server Error",
    });

  }
}
);

router.get(
  "/list-product",
  async (req, res) => {
    try {

      const productList =
        await Product.find().populate("categories");

      return res.status(200).json({
        products: productList,
      });

    } catch (error) {

      console.log(error);

      return res.status(500).json({
        message: "Server Error",
      });

    }
  }
);

router.delete(
  "/delete-product/:id",
  protect,
  admin,
  async (req, res) => {
    try {

      const { id } =
        req.params;

      await Product.findByIdAndDelete(
        id
      );

      return res.status(200).json({
        message:
          "Product Deleted Successfully",
      });

    } catch (error) {

      console.log(error);

      return res.status(500).json({
        message:
          "Server Error",
      });

    }
  }
);

router.put("/update-product/:id", protect, admin, upload.single("image"), async (req, res) => {
  try {

    const { id } = req.params;

    const {
      productName,
      description,
      price,
      categories,
    } = req.body;

    const existingProduct = await Product.findById(id);

    if (!existingProduct) {
      return res.status(404).json({
        message:
          "Product Not Found",
      });
    }

    const image =req.file ? req.file.path : existingProduct.image;

    const updatedData = {
      productName,
      image,
      description,
      price,
      categories,
    };

    const updatedProduct = await Product.findByIdAndUpdate(id,updatedData);

    if (!updatedProduct) {
      return res.status(404).json({message:"Product Not Found",
      });
    }

    return res.status(200).json({message:"Product Updated Successfully",});

  } catch (error) {

    console.log(error);

    return res.status(500).json({message:"Server Error",});

  }
}
);

router.get(
  "/product/:id",
  async (req, res) => {

    try {

      const { id } =
        req.params;

      const productList =
        await Product.findById(
          id
        );

      return res.status(200).json({
        productList,
      });

    } catch (error) {

      console.log(error);

      return res.status(500).json({
        message:
          "Server Error",
      });

    }

  }
);

export default router;
