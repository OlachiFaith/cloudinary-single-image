const express = require('express');
const router = express.Router();
const upload = require('../middleware/multer');
const { addProduct, updateProduct, getOne, getAll, deleteProduct } = require('../controllers/productController');

router.post('/add-product', upload.single('image'), addProduct);

router.patch('/update-product/:id', upload.single('image'), updateProduct );

router.get('/product/:id', getOne );

router.get('/product', getAll);

router.delete('/deleteProduct/:id', deleteProduct)

module.exports = router
