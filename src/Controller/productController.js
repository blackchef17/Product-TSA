import {
  createProduct,
  getAllProducts,
  getProductByid,
  updateProduct,
  deleteProduct,
} from "../Model/productModel.js";

// CREATE A PRODUCT
export const addProduct = (req, res) => {
  const { name, price, description } = req.body;

  // VALIDATE PRODUCT DETAILS
  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({
      message: "Product name is required",
    });
  }

  if (typeof price !== "number" || price < 0) {
    return res.status(400).json({
      message: "Price must be a valid non-negative number",
    });
  }

  //CREATE PRODUCT
  const product = createProduct({
    name: name.trim,
    price,
    description,
  });

  res.status(200).json({
    message: "Product successfully created",
    product,
  });
};

// GET ALL PRODUCT
export const getProducts = (req, res) => {
  const products = getAllProducts();

  res.status(200).json({
    message: "Product retrieved successfully",
    product,
  });
};

// 3. GET PRODUCT BY ID
export const getSingleProduct = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      message: "Invalid product ID",
    });
  }

  const product = getProductById(id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.status(200).json({
    message: "Product retrieved successfully",
    product,
  });
};

// 4. UPDATE PRODUCT
export const editProduct = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      message: "Invalid product ID",
    });
  }

  const { name, price, description } = req.body;

  const existingProduct = getProductById(id);

  if (!existingProduct) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  if (name !== undefined && (typeof name !== "string" || !name.trim())) {
    return res.status(400).json({
      message: "Name must be a non-empty string",
    });
  }

  if (price !== undefined && (typeof price !== "number" || price < 0)) {
    return res.status(400).json({
      message: "Price must be a non-negative number",
    });
  }

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({
      message: "Description must be a string",
    });
  }

  const updatedProduct = updateProduct(id, {
    ...(name !== undefined && { name: name.trim() }),
    ...(price !== undefined && { price }),
    ...(description !== undefined && { description }),
  });

  res.status(200).json({
    message: "Product updated successfully",
    product: updatedProduct,
  });
};

// 5. DELETE PRODUCT
export const removeProduct = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      message: "Invalid product ID",
    });
  }

  const deletedProduct = deleteProduct(id);

  if (!deletedProduct) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.status(200).json({
    message: "Product deleted successfully",
    product: deletedProduct,
  });
};
