const mongoose = require('mongoose');


const productSchema = new mongoose.Schema({
    name: {type: String, required: true},
    description: {type: String, required: true},
    price: {type: Number, required: true, min: 0.01},
    category: {type: String, required: true},
    stock: {type: Number, required: true, min: 0},
    imageUrl: {type: String, required: true},
    createdAt: { type: Date, default: Date.now},
    rating: {type: Number, default: 0},
    numReviews: {type: Number, default: 0}
});

const Products = mongoose.model('Product', productSchema);

module.exports = Products;