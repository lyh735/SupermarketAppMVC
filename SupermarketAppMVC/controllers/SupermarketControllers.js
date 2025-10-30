const Supermarket = require('../models/Supermarket');

const SupermarketController = {
    // List all products
    getAllProducts: function(req, res) {
        Supermarket.getAllProducts((error, results) => {
            if (error) {
                req.flash('error', 'Error retrieving products');
                return res.redirect('/');
            }
            res.render(req.originalUrl.includes('inventory') ? 'inventory' : 'shopping', { 
                products: results, 
                user: req.session.user 
            });
        });
    },

    // Get product by ID
    getProductById: function(req, res) {
        const productId = req.params.id;
        Supermarket.getProductById(productId, (error, results) => {
            if (error) {
                req.flash('error', 'Error retrieving product');
                return res.redirect('/shopping');
            }
            if (!results || results.length === 0) {
                req.flash('error', 'Product not found');
                return res.redirect('/shopping');
            }
            res.render(req.originalUrl.includes('updateProduct') ? 'updateProduct' : 'product', {
                product: results[0],
                user: req.session.user
            });
        });
    },

    // Add new product
    addProduct: function(req, res) {
        const productData = {
            productName: req.body.name,
            quantity: req.body.quantity,
            price: req.body.price,
            image: req.file ? req.file.filename : null
        };

        Supermarket.addProduct(productData, (error, result) => {
            if (error) {
                req.flash('error', 'Error adding product');
                return res.redirect('/addProduct');
            }
            req.flash('success', 'Product added successfully');
            res.redirect('/inventory');
        });
    },

    // Update product
    updateProduct: function(req, res) {
        const productId = req.params.id;
        const productData = {
            productName: req.body.name,
            quantity: req.body.quantity,
            price: req.body.price,
            image: req.file ? req.file.filename : req.body.currentImage
        };

        Supermarket.updateProduct(productId, productData, (error, result) => {
            if (error) {
                req.flash('error', 'Error updating product');
                return res.redirect(`/updateProduct/${productId}`);
            }
            req.flash('success', 'Product updated successfully');
            res.redirect('/inventory');
        });
    },

    // Delete product
    deleteProduct: function(req, res) {
        const productId = req.params.id;
        Supermarket.deleteProduct(productId, (error, result) => {
            if (error) {
                req.flash('error', 'Error deleting product');
                return res.redirect('/inventory');
            }
            req.flash('success', 'Product deleted successfully');
            res.redirect('/inventory');
        });
    },

    // Show add product form
    showAddProductForm: function(req, res) {
        res.render('addProduct', { user: req.session.user });
    }
};

module.exports = SupermarketController;