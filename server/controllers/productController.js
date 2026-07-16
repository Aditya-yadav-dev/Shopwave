import Product from '../models/productModel.js';
import cloudinary from '../utils/cloudinary.js';
import fs from 'fs';

// @desc   Create a product (admin only)
// @route  POST /api/products
export const createProduct = async (req, res) => {
  const { name, description, price, discountPrice, category, brand, stock } = req.body;
//  console.log('Creating product:', { name, description, price, discountPrice, category, brand, stock });
  let images = [];
  // console.log('Files received:', req.files);
  if (req.files && req.files.length > 0) {
    for (const file of req.files) {
      // console.log('Processing file:', file.path);
      const result = await cloudinary.uploader.upload(file.path, {
        folder: 'shopwave/products',
      }).catch((err) => {
        // console.error('Cloudinary upload error:', err);
        res.status(500);
         fs.unlinkSync(file.path);
        throw new Error('Image upload failed');
      });
      // console.log('Uploaded image result:', result);
      images.push({ url: result.secure_url, public_id: result.public_id });
      fs.unlinkSync(file.path); // remove temp local file
    }
  }
 // console.log('Uploaded images:', images);
  const product = await Product.create({
    name,
    description,
    price,
    discountPrice,
    category,
    brand,
    stock,
    images,
    createdBy: req.user._id,
  });

  res.status(201).json(product);
};

// @desc   Get all products — with search, filter, pagination
// @route  GET /api/products
export const getProducts = async (req, res) => {
  const pageSize = 12;
  const page = Number(req.query.page) || 1;

  const keyword = req.query.keyword
    ? { name: { $regex: req.query.keyword, $options: 'i' } }
    : {};

  const category = req.query.category ? { category: req.query.category } : {};

  const priceFilter = {};
  if (req.query.minPrice) priceFilter.$gte = Number(req.query.minPrice);
  if (req.query.maxPrice) priceFilter.$lte = Number(req.query.maxPrice);
  const price = req.query.minPrice || req.query.maxPrice ? { price: priceFilter } : {};

  const filters = { ...keyword, ...category, ...price };

  const count = await Product.countDocuments(filters);
  const products = await Product.find(filters)
    .limit(pageSize)
    .skip(pageSize * (page - 1))
    .sort({ createdAt: -1 });

  res.json({
    products,
    page,
    pages: Math.ceil(count / pageSize),
    total: count,
  });
};

// @desc   Get single product by ID
// @route  GET /api/products/:id
export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
};

// @desc   Update product (admin only)
// @route  PUT /api/products/:id
export const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const { name, description, price, discountPrice, category, brand, stock } = req.body;

  product.name = name || product.name;
  product.description = description || product.description;
  product.price = price ?? product.price;
  product.discountPrice = discountPrice ?? product.discountPrice;
  product.category = category || product.category;
  product.brand = brand || product.brand;
  product.stock = stock ?? product.stock;

  // If new images uploaded, add them
  if (req.files && req.files.length > 0) {
    for (const file of req.files) {
      const result = await cloudinary.uploader.upload(file.path, {
        folder: 'shopwave/products',
      });
      product.images.push({ url: result.secure_url, public_id: result.public_id });
      fs.unlinkSync(file.path);
    }
  }

  
  const updatedProduct = await product.save();
  res.json(updatedProduct);
};

// @desc   Delete product (admin only)
// @route  DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Remove images from Cloudinary too
  for (const img of product.images) {
    await cloudinary.uploader.destroy(img.public_id);
  }

  await product.deleteOne();
  res.json({ message: 'Product removed' });
};

// @desc   Get distinct categories (for filter dropdown)
// @route  GET /api/products/categories
export const getCategories = async (req, res) => {
  const categories = await Product.distinct('category');
  res.json(categories);
};