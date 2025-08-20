import bcrypt from 'bcryptjs';
import User from '../model/UserSchema.js';
import jwt from 'jsonwebtoken';
export const LoginUser = async(req, res) => {
    const {email, password} = req.body;
    if (!email || !password) {
        return res.status(404) .json({message: 'please provide all fields to login'})
    };

    try {
        const user = await User.findOne({email});
        if(!user) {
            return res.status(404) .json({message: 'User not found, please register first!'});
        }
        // Check if the provided password matches the hashed password in the database
        // bcrypt.compareSync is used to compare the plain text password with the hashed password
        // Note: bcrypt.compare is asynchronous, so we use await here
        // If the passwords match, it returns true; otherwise, it returns false
         const validPassword = await bcrypt.compare(password, user.password);       
        if (!validPassword) {
            return res.status(400) .json({message: 'password or email is invalid, please enter correct credentials!'});
        }
        const GetToken = (id) => {return jwt.sign( {id}, process.env.JWT_SECRET, {expiresIn: "10m"})};
        const token = GetToken(user._id);
        return res
        .cookie('token', token, {httpOnly: true, sameSite: 'strict'})
        .status(200) 
        .json({message: `Login Successful', ${user.name}`})
    }
    
    catch (error) {
        return res.status(500) .json({message: 'error logging in', error: error.message});
    }   
};
export default LoginUser;