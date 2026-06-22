import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  productName: {
    type: String,
  },
  image: {
    type: String,
  },
  description: {
    type: String,
  },
  price: {
    type: String,
  },
  categories: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
  },
});

const Product = mongoose.model(
  "Product",
  productSchema
);

export default Product;
