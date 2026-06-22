import express from "express";
import Category from "../models/Category.js";
import upload from "../middleware/upload.js";
import {protect,admin,} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/add-category",protect,admin,upload.single("image"),async (req, res) => {

    try {
      const {categoryName,} = req.body;

      const image = req.file.path;

      const newCategory = new Category({
          categoryName,
          image,
        });

      await newCategory.save();

      return res.status(200).json({message:"Category Added Successfully",});

    } catch (error) {

      return res.status(500).json({message:"Server Error",});
    }
  }
);

router.get(
  "/list-category",
  async (req, res) => {

    try {

      const categories =
        await Category.find();

      return res.status(200).json({
        categories,
      });

    } catch (error) {

      return res.status(500).json({
        message:
          "Server Error",
      });

    }

  }
);

router.put(
  "/edit-category/:id",
  protect,
  admin,
  upload.single("image"),
  async (req, res) => {

    try {

      const { id } =
        req.params;

      const {
        categoryName,
      } = req.body;

      const existingCategory =
        await Category.findById(id);

      const image =
        req.file
          ? req.file.path
          : existingCategory.image;

      await Category.findByIdAndUpdate(
        id,
        {
          categoryName,
          image,
        }
      );

      return res.status(200).json({
        message:
          "Category Updated Successfully",
      });

    } catch (error) {

      return res.status(500).json({
        message:
          "Server Error",
      });

    }

  }
);

router.delete("/delete-category/:id",protect,admin,async (req, res) => {
    try {
      const { id } = req.params;

      await Category.findByIdAndDelete(id);

      return res.status(200).json({message:"Category Deleted Successfully",});

    } catch (error) {

      return res.status(500).json({message:"Server Error",});
    }
  }
);

export default router;
