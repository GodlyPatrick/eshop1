//Authmiddleware
import jwt from 'jsonwebtoken';
import User from '../model/UserSchema.js';
const AuthMiddleware = async (req, res, next) => {
    const token = req.cookies.token; // Assuming the token is stored in cookies
     const secretkey = process.env.JWT_SECRET;
    if (!token) {
        return res .status(401) .json({message: 'unauthorized access, please login first!'});
       }
      
       try {
        const validToken = jwt.verify(token, secretkey);
        if (!validToken) {
            return res.status(401) .json({message: 'invalid token!'});
            }
            const verifiedUser = await User.findById(validToken.id).select('-password'); // Exclude password field
            req.user = verifiedUser; // Attach the user information to the request object
            if (!verifiedUser) {
                return res.status(404) .json({message: 'user not found!'});
            }
            next(); // Proceed to the next middleware or route handler
            }
            catch (error) {
                return res.status(500) .json({message: 'error verifying user', error: error.message});
            }
};
export default AuthMiddleware;

















// const userAuth =(req, res, next) => {
//     const password = true
//     const email = 'correct'
//     if (password  && email === 'correct' )
//         next() //('route');
//     else if(password && email !== 'correct')
//         res.send('pls check your password or email')
//     else( res.send('you are not authorized to login'))
// };
// // User interface 
// const userinterface = (req, res) => {
//     res.send('welcome to the user interface, guest!'
// module.exports = {userAuth, userinterface}