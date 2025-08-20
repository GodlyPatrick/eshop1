import Router from 'express'
const UserRouter = Router()
import {createUser, getAllUsers, getAuser, updateUser, updateUserProfile, deleteUser} from '../controllers/Usercontroller.js';
import AuthMiddleware from '../middlewares/AuthMiddleware.js';
//const users = require('../db/store')
UserRouter
.get('/users', AuthMiddleware, getAllUsers)
.get('/finduser', AuthMiddleware, getAuser)
// POST endpoint to create a new user
.post('/signup', createUser)
// PUT endpoint to update an existing user
 .put('/edituser/:id', AuthMiddleware, updateUser)
 //update a user's profile
  .put('/userprofile/:id', AuthMiddleware, updateUserProfile)
//Delete an existing user
.delete('/deleteuser/:id', AuthMiddleware, deleteUser);
export default UserRouter;

