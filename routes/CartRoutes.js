import Router from 'express';
import CreateCart from '../controllers/CartController.js';
import AuthMiddleware from '../middlewares/AuthMiddleware.js';
// Create a new router instance for cart operations
const CartRouter = Router();
// Define routes/endpoints for cart operations
CartRouter
  // POST endpoint to create a new cart or add a product to an existing cart
  .post('/createcart/:productId', AuthMiddleware, CreateCart);
export default CartRouter;