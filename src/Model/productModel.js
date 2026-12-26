let products = [];
let nextId = 1;

// CREATE PRODUCT
export const createProduct = (productData) => {
  const newProduct = {
    id: nextId++,
    name: productData.name,
    price: productData.price,
    description: productData.description || "",
  };

  products.push(newProduct);

  return newProduct;
};

// GET ALL PRODUCT
export const getAllProducts = () => {
  return products;
};

// GET PRODUCT BY ID
export const getProductByid = (id) => {
  return products.find((product) => product.id === id);
};

// UPDATE PRODUCT
export const updateProduct = (id, productData) => {
  const product = getProductByid(id);

  if (!product) return null;

  Object.assign(product, productData);

  return product;
};

// DELETE PRODUCT
export const deleteProduct = (id) => {
  const index = products.findIndex((product) => product.id === product);

  if (index === -1) return null;

  return products.splice(index, 1)[0];
};
