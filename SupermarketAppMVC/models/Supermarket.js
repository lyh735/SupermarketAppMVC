const db = require('../db');

const Supermarket = {
    // Get all products
    getAllProducts: function(callback) {
        const sql = 'SELECT * FROM products';
        db.query(sql, callback);
    },

    // Get product by ID
    getProductById: function(productId, callback) {
        const sql = 'SELECT * FROM products WHERE Id = ?';
        db.query(sql, [productId], callback);
    },

    // Add new product
    addProduct: function(productData, callback) {
        const sql = 'INSERT INTO products (productName, quantity, price, image) VALUES (?, ?, ?, ?)';
        db.query(sql, [
            productData.productName,
            productData.quantity,
            productData.price,
            productData.image
        ], callback);
    },

    // Update product
    updateProduct: function(productId, productData, callback) {
        const sql = 'UPDATE products SET productName = ?, quantity = ?, price = ?, image = ? WHERE Id = ?';
        db.query(sql, [
            productData.productName,
            productData.quantity,
            productData.price,
            productData.image,
            productId
        ], callback);
    },

    // Delete product
    deleteProduct: function(productId, callback) {
        const sql = 'DELETE FROM products WHERE Id = ?';
        db.query(sql, [productId], callback);
    }
};

module.exports = Supermarket;
