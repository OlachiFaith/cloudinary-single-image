// import model
const { request } = require('http');
const productModel = require('../models/product');
const fs = require('fs')
const cloudinary = require('../config/cloudinary')

exports.addProduct = async (req, res)=> {
    try {
        const {productName, description, price} = req.body;
        // console.log('Req File', req.file);

        const result = await cloudinary.uploader.upload(req.file.path);

        fs.unlinkSync(req.file.path)
        
        const productData = {
            productName: productName,
            description,
            price,
            image: result.secure_url,
            imagePublicId: result.public_id
        };
        const product = await productModel.create(productData);

        res.status(201).json({
            message: 'Product Added Successfully',
            data: product
        })
    } catch (error) {
        // fs.unlinkSync(req.file.path)
        res.status(500).json({
            message: error.message
        })
    }
};

exports.updateProduct = async(req, res) => {
    try {
        const { id } = req.params;
        const { productName, description, price } = req.body;

        const product = await productModel.findByPk(id);
        if (!product) {
            return res.status(404).json({
                message: 'Product Not Found'
            })
        }
        const result = await cloudinary.uploader.upload(req.file.path);

        fs.unlinkSync(req.file.path)

        const productData = {
            productName,
            description,
            price,
            image: result.secure_url,
            imagePublicId: result.public_id
        }
        // Check if a new file is being uploaded
        // if (req.file) {
        //     //  Check if the old file exists
        //     const oldImageExists = fs.existsSync(product.image);
        //     if (oldImageExists) {
        //         // Delete the old file and update the new file into the product object
        //         productData.image = req.file.path;
        //         fs.unlinkSync(product.image)
        //     }
        // }
        const updatedProduct = await productModel.update(productData, {
            where: { id }
        });

        // Send a success response
        res.status(200).json({
            message: 'Product updated successfully',
            data: updatedProduct
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.getOne = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await productModel.findByPk(id);
        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            })
        }

         res.status(200).json({
                message: 'Product found',
                data: product
         })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.getAll = async(req, res) => {
    try {
        const product = await productModel.findAll();

        res.status(200).json({
            message: 'All Products',
            data: product
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

exports.deleteProduct = async(req, res) => {
    try {
        const { id } = req.params;

        const product = await productModel.findByPk(id);
        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            })
        }
        
        const deleteproduct = productModel.destroy({ where: { id}});
        console.log(product);

        await cloudinary.uploader.destroy(product.imagePublicId)
        

        res.status(200).json({
            message: 'Products deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
