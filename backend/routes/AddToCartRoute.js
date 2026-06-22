import express from "express";
import AddToCart from "../models/AddToCart.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/add-to-cart", protect, async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user._id;

    let cart = await AddToCart.findOne({ user: userId });

    if (!cart) {
      cart = await AddToCart.create({
        user: userId,
        items: [
          {
            product: productId,
            quantity: quantity || 1,
          },
        ],
      });
    } else {
      const itemIndex = cart.items.findIndex(
        (item) => item?.product?.toString() === productId
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += (quantity || 1);
      } else {
        cart.items.push({
          product: productId,
          quantity: quantity || 1,
        });
      }
      await cart.save();
    }

    return res.status(200).json({
      message: "Product Is Added To Cart",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/get-cart",protect,async (req, res)=> {
    try {
      const userId = req.user._id;

      const cart = await AddToCart.findOne({user: userId,}).populate({
        path: "items.product",
        populate: {
          path: "categories",
          model: "Category",
        },
      });

      return res.status(200).json({cartItems: cart?.items || [],});
    } catch (error) {
      return res.status(500).json({message: error.message,});
    }
  }
);

router.put("/update-quantity",protect,async (req, res) => {
try {
      const { productId, quantity } = req.body;
      const userId = req.user._id;

      const cart = await AddToCart.findOne({user: userId,});

      if (!cart) {
        return res.status(404).json({message: "Cart Not Found",});
      }

      const itemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productId
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity = quantity;
        await cart.save();
      }

      return res.status(200).json({message: "Quantity Updated",});
    } catch (error) {
      return res.status(500).json({message: error.message,});
    }
  }
);


router.delete("/remove-item/:id", protect, async (req, res) => {
  try {
    const itemId = req.params.id;
    const userId = req.user._id;

    const cart = await AddToCart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart Not Found" });
    }

    const index = cart.items.findIndex(
      (item) => item.product.toString() === itemId
    );

    if (index > -1) {
      cart.items.splice(index, 1);
      await cart.save();
    }

    return res.status(200).json({ message: "Item Removed" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.delete("/clear-cart", protect, async (req, res) => {
  try {
    const userId = req.user._id;

    const cart = await AddToCart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart Not Found" });
    }

    cart.items = [];
    await cart.save();

    return res.status(200).json({ message: "Cart Cleared" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

export default router;
