const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product');

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://mongo:27017/products-service', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

// Create a new product
app.post('/products', async (req, res) => {
    const { name, price } = req.body;
    const product = new Product({ name, price });
    await product.save();
    res.json(product);
});

// Get all products
app.get('/products', async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

// Get a product by id
app.get('/products/:id', async (req, res) => {
    const product = await Product.findById(req.params.id);
    res.json(product);
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Products service listening on port ${PORT}`);
});