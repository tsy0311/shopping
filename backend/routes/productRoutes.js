// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const requireWriteToken = require('../middleware/requireWriteToken');

// Get all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a new product
router.post('/', requireWriteToken, async (req, res) => {
    const product = new Product({
        title: req.body.title,
        price: req.body.price,
        brand: req.body.brand,
        thumbnail: req.body.thumbnail,
    });

    try {
        const newProduct = await product.save();
        res.status(201).json(newProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Export the router
module.exports = router;
