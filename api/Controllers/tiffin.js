import { Tiffin } from "../Models/Tiffin.js";

//add products
export const addProduct = async (req, res) => {
  const {
    title,
    description,
    price1,
    price2,
    price3,
    rating,
    distance,
    cooktime,
    category,
    qty,
    imgSrc,
  } = req.body;



  try {
    let product = await Tiffin.create({
      title,
      description,
      price1,
    price2,
    price3,
      rating,
      distance,
      cooktime,
      category,
      qty,
      imgSrc,
    });

    res.json({ message: "product add sucessfully...", product });
  } catch (error) {
    res.json({ message: error.message });
  }
};



//all product,list product
export const getProducts = async (req, res) => {
  let products = await Tiffin.find().sort({ createdAt: -1 });
  res.json({ message: "all products", products });
};

//get product by id

export const getProductById = async (req, res) => {
  const id = req.params.id;

  let product = await Tiffin.findById(id);
  if (!product) return res.json({ message: "Invalid id" });
  res.json({ message: "specific  products", product });
};

//update product by id

export const updateProductById = async (req, res) => {
  const id = req.params.id;
  let user = await Tiffin.findByIdAndUpdate(id, req.body, { new: true });
  if (!user) return res.json({ message: "Invalid id" });
  res.json({ message: "product has been updated...", user });
};

//delete product by id

export const deleteProductById = async (req, res) => {
  const id = req.params.id;
  let user = await Tiffin.findByIdAndDelete(id);
  if (!user) return res.json({ message: "Invalid id" });
  res.json({ message: "product has been Deleted...", user });
};
