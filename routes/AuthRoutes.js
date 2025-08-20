
import Router from 'express';
import LoginUser from '../controllers/AuthController.js';
const AuthRouter = Router();

//defie routes/endpoints for authentication

AuthRouter
.post('/login', LoginUser);

export default AuthRouter;