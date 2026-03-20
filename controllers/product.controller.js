const { product } = require('../models/product.model.js');

async function getProducts() {
    return await product.find({}); // '{}' indica que são todos os produtos
}

async function getProductById(id) {
    return await product.findById(id);
}

async function createProduct(name, quantity, price) {
    return await product.create({name, quantity, price});
}

async function updateProduct(id, name, quantity, price) {
    const updatedProduct = await product.findByIdAndUpdate(id, {name, quantity, price});
    if (!updatedProduct) {
        const error = new Error('Product not found');
        error.status = 400;
        throw error;
    }
    
    return await getProductById(id); 
}

async function deleteProduct(id) {
    const deletedProduct = await product.findByIdAndDelete(id);
    if (!deletedProduct) {
        const error = new Error('Product not found');
        error.status = 400;
        throw error;
    }
    return deletedProduct;
}


module.exports = { createProduct, getProducts, getProductById, updateProduct, deleteProduct }