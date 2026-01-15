import { Products } from "../Models/Product.js";

//add products
export const addProduct = async (req, res) => {
  const {
    title,
    description,
    price,
    rating,
    distance,
    cooktime,
    category,
    qty,
    openTime,
    closeTime,
    imgSrc,
  } = req.body;



  try {
    let product = await Products.create({
      title,
      description,
      price,
      rating,
      distance,
      cooktime,
      category,
      qty,
      openTime,
      closeTime,
      imgSrc,
    });

    res.json({ message: "product add sucessfully...", product });
  } catch (error) {
    res.json({ message: error.message });
  }
};



//all product,list product
export const getProducts = async (req, res) => {
  let products = await Products.find().sort({ createdAt: -1 });
  res.json({ message: "all products", products });
};

//get product by id

export const getProductById = async (req, res) => {
  const id = req.params.id;

  let product = await Products.findById(id);
  if (!product) return res.json({ message: "Invalid id" });
  res.json({ message: "specific  products", product });
};

//update product by id

export const updateProductById = async (req, res) => {
  const id = req.params.id;
  let user = await Products.findByIdAndUpdate(id, req.body, { new: true });
  if (!user) return res.json({ message: "Invalid id" });
  res.json({ message: "product has been updated...", user });
};

//delete product by id

export const deleteProductById = async (req, res) => {
  const id = req.params.id;
  let user = await Products.findByIdAndDelete(id);
  if (!user) return res.json({ message: "Invalid id" });
  res.json({ message: "product has been Deleted...", user });
};
