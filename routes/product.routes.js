const express = require('express');
const { getProducts, getProductById, createProduct, updateProduct, deleteProduct } = require('../controllers/product.controller.js');
const router = express.Router();

// middleware para validar IDs em requests
const validateId = (req, res, next) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: 'Invalid ID' });
    }
    next();
};

router.get('/', async (req, res) => {
    try {
        const products = await getProducts();
        res.status(200).json({ message: 'Products retrieved', body: products });
    }
    catch (error) {
        console.log('Error retrieving products: ', error);
        res.status(500).json({ message: 'Internal server error', error: error.message })
    }
});

router.get('/:id', validateId, async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).send('ID field required');
    }
    try {
        const product = await getProductById(id);
        res.status(200).json({ message: 'Product retrived', body: product });
    }
    catch (error) {
        console.error('Error retrieving product: ', error);
        res.status(500).json({ message: 'Internal server error', error: error.message })
    }

});

router.post('/', validateId, async (req, res) => {
    const { name, quantity, price} = req.body;
    if (!name || !quantity || !price) {
        return res.status(400).send('Name, quantity and price fields required');
    }
    try {
        const newProduct = await createProduct(name, quantity, price);
        res.status(201).json({ message: 'Product created', body: newProduct });
    }
    catch (error) {
        console.error('Error creating product: ', error);
        res.status(500).json({ message: 'Internal server error', error: error.message })
    }
});

router.put('/:id', validateId, async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).send('ID field required');
    }

    const { name, quantity, price } = req.body;
    try {
        const product = await updateProduct(id, name, quantity, price);
        res.status(200).json({ message: 'Product updated', body: product })
    }
    catch (error) {
        console.error('Error updating product: ', error);
        res.status(500).json({ message: 'Internal server error', error: error.message })
    }
});

router.delete('/:id', validateId, async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).send('ID field required');
    }
    try {
         const deletedProduct = await deleteProduct(id);
         res.status(200).json({ message: 'Product deleted', body: deletedProduct })
    }
    catch (error) {
        console.error('Error deleting product: ', error);
        res.status(500).json({ message: 'Internal server error', error: error.message })

    }
});

module.exports = { productsRouter: router };