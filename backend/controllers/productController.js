const Product = require("../model/Product.js");

const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

const getProductsById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product)
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
}

const createProduct = async (req, res) => {

    try {
        const { name, description, price, category, stock, imageUrl } = req.body;
        const product = new Product({
            name,
            description,
            price,
            category,
            stock,
            imageUrl
        });
        const savedProduct = await product.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        console.error("Create product error:", error);
        res.status(error.name === "ValidationError" ? 400 : 500).json({
            message: error.name === "ValidationError" ? error.message : "Server error"
        });
    }
};


const updateProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock, imageUrl } = req.body;
        const product = await Product.findById(req.params.id);
        if (product) {
            if (name !== undefined) product.name = name;
            if (description !== undefined) product.description = description;
            if (price !== undefined) product.price = price;
            if (category !== undefined) product.category = category;
            if (stock !== undefined) product.stock = stock;
            if (imageUrl !== undefined) product.imageUrl = imageUrl;
            const updatedProduct = await product.save();
            res.json(updatedProduct);
        }
        else {
            res.status(404).json({ message: 'Product no found' });

        }
    } catch (error) {
        console.error("Update product error:", error);
        res.status(error.name === "ValidationError" ? 400 : 500).json({
            message: error.name === "ValidationError" ? error.message : "Server Error"
        });
    }
};


const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            await product.deleteOne();
            res.json({ message: 'Product removed' });
        }
        else {
            res.status(404).json({ message: 'Product not found' })
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};




module.exports = {
  getProducts,
  getProductsById,
  createProduct,
  updateProduct,
  deleteProduct,
};
