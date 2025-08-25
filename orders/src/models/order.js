const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    products: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    }],
    user: String, // For simplicity, we'll use a string for the user for now
    total: Number,
});

module.exports = mongoose.model('Order', orderSchema);