const Product = require("../model/Product");
const cloudinary = require("../config/cloudinary");

const getProducts = async (req, res) => {
  try {
    const {
      search,
      category,
      sortBy = "createdAt",
      sortOrder = "desc",
      page = 1,
      limit = 20
    } = req.query;

    // Build filter query
    const filter = {};

    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    if (category) {
      filter.category = category;
    }

    // Parse pagination
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));
    const skip = (pageNum - 1) * limitNum;

    // Parse sorting
    const sortField = ["price", "name", "createdAt", "ratings"].includes(sortBy) ? sortBy : "createdAt";
    const order = sortOrder === "asc" ? 1 : -1;

    const sortObj = {};
    sortObj[sortField] = order;

    // Execute queries in parallel
    const [products, totalCount] = await Promise.all([
      Product.find(filter).sort(sortObj).skip(skip).limit(limitNum),
      Product.countDocuments(filter)
    ]);

    // Get distinct categories for the sidebar filter
    const categories = await Product.distinct("category");

    res.json({
      products,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: totalCount,
        pages: Math.ceil(totalCount / limitNum),
        hasNext: pageNum * limitNum < totalCount,
        hasPrev: pageNum > 1
      },
      categories
    });
  } catch (error) {
    console.error("getProducts error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const createProduct = async (req,res) => {
  try {
    const { name, description, price, category, stock } = req.body;
    let imageUrl = "";
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
    //   console.log(result)
      imageUrl = result.secure_url;
    }
    const product = new Product ({
        name,
        description,
        price,
        category,
        stock,
        imageUrl
    })
    const savedProduct = await product.save()
    res.status(201).json(savedProduct)
  } catch (error) {
    res.status(500).json({message: "Server error"})
  }
};


const updateProduct = async (req,res) =>{
    try {
        const {name, description,price, category, stock} = req.body
        const product = await Product.findById(req.params.id)
        if(product){
            product.name = name || product.name
            product.description = description || product.description
            product.price = price || product.price
            product.category = category || product.category
            product.stock = stock || product.stock
            if(req.file){
                const result = await cloudinary.uploader.upload(req.file.path)
                // console.log(result)
                product.imageUrl = result.secure_url
            }
            const updatedProduct = await product.save()
            res.json(updatedProduct)
        } else {
            res.status(404).json({message: "Product not found"})
        }
    } catch (error) {
        res.status(500).json({message:"Server error"})
    }
}

const deleteProduct = async(req,res)=>{
    try {
        const product = await Product.findById(req.params.id)

        if(product){
            await product.deleteOne()
            res.json({message:"Product removed"})
        } else {
            res.status(404).json({message:"Product not found"})
        }
    } catch (error) {
        res.status(500).json({message:"Server error"})
    }
}

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
}