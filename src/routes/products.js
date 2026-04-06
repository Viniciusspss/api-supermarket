const express = require('express');
const { getProducts, createProduct } = require('../controllers/productController');
const { authenticateToken } = require('../middlewares/auth');

const router = express.Router();

router.get('/', getProducts);
router.post('/', authenticateToken, createProduct);

module.exports = router;