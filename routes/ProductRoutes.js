import Router from 'express'
const ProductRouter = Router();
import { createProduct, getAllProducts, getMyProduct, 
    getProductBySpec, updateProduct, deleteProduct } from '../controllers/ProductController.js';
import AuthMiddleware from '../middlewares/AuthMiddleware.js';


ProductRouter
// POST endpoint to create a new product
.post('/Createproduct', AuthMiddleware, createProduct)
// GET endpoint to retrieve all products
.get('/products', AuthMiddleware, getAllProducts)
// POST endpoint to get a product by ID
.get('/myproduct', AuthMiddleware, getMyProduct)
// GET endpoint to retrieve a specific product by its attributes
.get('/Aproduct', getProductBySpec)
// PUT endpoint to update an existing product
.put('/updateproduct/:id', AuthMiddleware, updateProduct)
// DELETE endpoint to delete a product
.delete('/deleteproduct/:id', AuthMiddleware, deleteProduct);

// Export the ProductRouter to be used in the main application file
export default ProductRouter;



