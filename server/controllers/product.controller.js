import { v2 as cloudinary } from "cloudinary";
import Product from "../models/product.model.js";
//!adding products

export const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestseller,
    } = req.body;

    const image1 = req.files.image1 && req.files.image1[0];
    const image2 = req.files.image2 && req.files.image2[0];
    const image3 = req.files.image3 && req.files.image3[0];
    const image4 = req.files.image4 && req.files.image4[0];

    const images = [image1, image2, image3, image4].filter(
      (item) => item !== undefined
    );

    let imageUrl = await Promise.all(
      images.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return result.secure_url;
      })
    );

    const productData = {
      name,
      description,
      category,
      price: Number(price),
      subCategory,
      bestseller: bestseller === "true" ? true : false,
      sizes: JSON.parse(sizes),//we cant directly add array in db, first we need to convert in json
      image: imageUrl,
      date: Date.now(),
    };

    const product = await Product.insertOne(productData);

    res.json({ success: true, message: "Product Added" });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: error.message });
  }
};

//!List Products

export const listProduct = async (req, res) => {
  try {
    const products = await Product.find({}).sort({date:-1});
    return res.json({ success: true, products });
  } catch (error) {
    console.log(error, message);
    return res.json({ success: false, message: error.message });
  }
};

//! Remove products

export const removeProduct = async (req, res) => {
  try {
    console.log(req.body.id)
    await Product.findByIdAndDelete(req.body.id);

    return res.json({ success: true, message: "Product removed" });
  } catch (error) {
    console.log(error, message);
    return res.json({ success: false, message: error.message });
  }
};

//!Single product info

export const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await Product.findById(productId);

    res.json({ success: true, product });
  } catch (error) {
    console.log(error, message);
    return res.json({ success: false, message: error.message });
  }
};
