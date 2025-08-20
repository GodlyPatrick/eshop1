// first things first, Import the express module
import express from 'express';
// Import the UserRouter from the routes directory
// It contains endpoints for creating, retrieving, and updating users
import UserRouter from './routes/UserRoutes.js';
// Import the ProductRouter from the routes directory
// It contains endpoints for creating, retrieving, and updating products
import ProductRouter from './routes/ProductRoutes.js';
// Import the CartRouter from the routes directory
// It contains endpoints for creating, retrieving, and updating a user's cart
import CartRouter from './routes/CartRoutes.js';
// Import the AuthRouter from the routes directory
// It contains endpoints for user authentication
import AuthRouter from './routes/AuthRoutes.js';
// Import the connectDB function to connect to MongoDB
import connectDB from './mongodb/mongodb.js';
// Import dotenv to load environment variables from a .env file
import dotenv from 'dotenv';
dotenv.config(); // Load environment variables from .env file
// Import cookie-parser to parse cookies in incoming requests
import cookieparser from 'cookie-parser';
// Call the connectDB function to establish a connection to MongoDB
connectDB();
// Create an instance of an Express application
// This will allow us to handle incoming requests and set up routes

const app = express();
// Set the port for the server to listen on
const PORT = process.env.port || 3000;
// Middleware to parse JSON bodies
app.use(express.json()); // Middleware to parse URL-encoded bodies (for form submissions)
app.use(express.urlencoded({ extended: true })); //middleware for parsing URL-encoded data
app.use(cookieparser()); // Middleware to parse cookies
//use Routes
// For user-related routes
app.use('/api/', UserRouter);
// For product-related routes
app.use('/api/', ProductRouter);
// For Cart-related routes
app.use('/api/', CartRouter);
// For authentication-related routes
app.use('/api/', AuthRouter);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 