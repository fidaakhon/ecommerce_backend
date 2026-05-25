import Product from "../models/product.models.js";

const uploadProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock, images, isFeatured } =
      req.body;

    if (!name || !description || !price || !category || !stock) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = req.user;
    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Unauthorized" });
    }

    if (!req.files || req.files.length === 0) {
      return res
        .status(400)
        .json({ message: "At least one image is required" });
    }

    const imagePaths = req.files.map(
      (file) => `./public/uploads/${file.filename}`,
    );

    const newProduct = new Product({
      name,
      description,
      price,
      category,
      stock,
      images: imagePaths,
      isFeatured: isFeatured || false,
      user: user._id,
    });

    await newProduct.save();

    return res.status(201).json({ message: "Product uploaded successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

const getProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("user", "name email")
      .select("-images -reviews -numReviews -isFeatured -createdAt -updatedAt");
    return res.status(200).json({ products });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).populate("user", "name email");
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    return res.status(200).json({ product });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isFeatured: true })
      .populate("user", "name email")
      .select("-images -reviews -numReviews -isFeatured -createdAt -updatedAt");
    return res.status(200).json({ products });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const products = await Product.find({ category })
      .populate("user", "name email")
      .select("-images -reviews -numReviews -isFeatured -createdAt -updatedAt");
    return res.status(200).json({ products });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

const getProductsGroupedByCategory = async (req, res) => {
  try {
    const products = await Product.aggregate([
      {
        $group: {
          _id: "$category",
          products: { $push: "$$ROOT" },
        },
      },
    ]);
    return res.status(200).json({ products });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

const getProductsSearch = async (req, res) => {
  try {
    const { query } = req.query;
    const products = await Product.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } },
      ],
    })
      .populate("user", "name email")
      .select("-images -reviews -numReviews -isFeatured -createdAt -updatedAt");
    return res.status(200).json({ products });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

export {
  uploadProduct,
  getProducts,
  getProductById,
  getFeaturedProducts,
  getProductsByCategory,
  getProductsGroupedByCategory,
  getProductsSearch,
};
