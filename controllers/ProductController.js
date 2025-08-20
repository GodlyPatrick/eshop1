//import mongoose from 'mongoose';
import Product from "../model/ProductSchema.js";
export const createProduct = async (req, res) => {
  const { name, size, color, price } = req.body;
  if (!name || !size || !color || !price) {
    return res
      .status(403)
      .json({ error: "no field should be left blank, please fill all fields" });
  }
  const user = req.user;

  try {
    if (price < 5) {
      return res.status(200).json({
        error: "could not upload item as price is below the minimum of $5",
      });
    }
    const products = new Product({ ...req.body, UserId: user._id });
    await products.save();
    console.log(req.body);
    return res.status(200).json({ message: "post created successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "error creating post!", error: error.message });
  }
};

export const getAllProducts = async (req, res) => {
  const products = await Product.find().populate("UserId", "-password"); // Exclude password field from the response
  res.status(200).json(products);

  try {
    if (!products) {
      return res.status(404).json({
        message:
          "No products found, refresh page or check your internet connection",
        error: error.message,
      });
    }
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getMyProduct = async (req, res) => {
  const user = req.user;
  if (!user) {
    return res
      .status(404)
      .json({ message: "user not found, please log in first!" });
  }
  console.log(req.user);

  try {
    const foundproduct = await Product.find({ UserId: user.id })
      .populate("UserId", "-password")
      .select("-password");
    if (!foundproduct) {
      return res.status(404).json({ message: "mehn!, we cant find that guy!" });
    }
    res.status(200).json({ message: "found it!", foundproduct });
  } catch (error) {
    return res.status(500).json({
      message: "sorry, we cannot find this product",
      error: error.message,
    });
  }
};

export const getProductBySpec = async (req, res) => {
  const { name, color, price, size } = req.query;
  const filter = {};

  if (name) filter.name = name
  if (color) filter.color = color
  if (price) filter.price = price
  if (size) filter.size = size
  try {
    const specificProduct = await Product.find(filter)
      .populate("UserId")
      .select("-password");
    if (!specificProduct) {
      return res
        .status(404)
        .json({ message: "product not found with this specification" });
    }
    res.status(200).json({ message: "found it!", specificProduct });
  } catch (error) {
    return res.status(500).json({
      message: "error finding product with this specification",
      error: error.message,
    });
  }
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, size, color, price } = req.body;
  const reqid = req.user._id;
  if (price < 5) {
    return res.status(400).json({ error: "price must be atleast $5" });
  }
    try {
       const product = await Product.findById(id)
        if (!product) {
            return res.status(404).json({ message: 'Product not found!' });
        };
        if (product.UserId.toString() === reqid.toString()) {
      await Product.findByIdAndUpdate(
        id,
        { name, size, color, price },
        { new: true },
      );
      res.status(200).json({ message: "product updated successfully" });
    } 
    else {
    return res
      .status(401)
      .json({ message: "you are not authorized to edit this Product!" });} 
    } catch (error) {
      return res.status(500).json({
        message: "error updating product, something went wrong",
        error: error.message,
      });
    }
  } 


export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  const userid = req.user.id;
  if (Product.UserId === userid) {
    try {
      await Product.findByIdAndDelete(id);
      res.status(200).json({ message: "product deleted successfully!" });
    } catch (error) {
      return res
        .status(500)
        .json({ message: "error deleting product!", error: error.message });
    }
  } else {
    return res.status(403).json({
      message: "sorry you are not authorized to delete someone else product!",
    });
  }
};
