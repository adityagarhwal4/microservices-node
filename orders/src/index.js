const express = require('express');
const mongoose = require('mongoose');
const axios = require('axios');
const Order = require('./models/order');

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://mongo:27017/orders-service', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

// Create a new order
app.post('/orders', async (req, res) => {
    const { productIds, user } = req.body;
    let total = 0;
    const products = [];

    for (const productId of productIds) {
        try {
            const response = await axios.get(`http://products:3001/products/${productId}`);
            const product = response.data;
            total += product.price;
            products.push(product);
        } catch (error) {
            return res.status(400).send(`Product with id ${productId} not found`);
        }
    }

    const order = new Order({
        products,
        user,
        total,
    });
    await order.save();
    res.json(order);
});

// Get all orders
app.get('/orders', async (req, res) => {
    const orders = await Order.find();
    res.json(orders);
});

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
    console.log(`Orders service listening on port ${PORT}`);
});