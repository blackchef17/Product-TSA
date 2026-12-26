import express from "express";

import {
  addProduct,
  fetchProducts,
  fetchProductById,
  editProduct,
  removeProduct,
} from "../controllers/productController.js";

const router = express.Router();

// Create product
router.post("/", addProduct);

// Get all products
router.get("/", fetchProducts);

// Get product by ID
router.get("/:id", fetchProductById);

// Update product
router.put("/:id", editProduct);

// Delete product
router.delete("/:id", removeProduct);

export default router;
