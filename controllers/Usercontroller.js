//const users = require('../db/store')
//const express = require('express');
import User from '../model/UserSchema.js';
import bcrypt from 'bcryptjs';

export const createUser = async (req, res) => {
    
    const { name, email, password } = req.body;
    if(!name || !email || !password) {
        return res.status(404) .json({message: 'please provide all fields'})
    }   
    try {
const existingUser = await User.findOne({email});
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        //bcrypt.genSaltSync(7); still trying to figure the way this works
        const hashedPassword = bcrypt.hashSync(password, 7);
          
    const user = new User({...req.body, password: hashedPassword});
    await user.save();
    res.json({message: 'User created successfully'})}
    catch (error) {
        res.status(500).json({message: 'Error creating user', error: error.message});
    }};

   export const getAuser = async (req, res) => {
        const user = req.user;
        if(!user) {
            return res.status(404) .json({message: 'user not found, please log in first!'})
        }
        try {

        const foundUser = await User.find({_id: user.id});
        if(!foundUser) {
            return res.status(404) .json({message: 'no existing user found!'})
        }
    }
    catch(error) {
        return res.status(500) .json({message: 'something went wrong, donot worry, we are fixing this!'})
    }};

export const getAllUsers = async (req, res) => {
    try{
        const users = await User.find().select('-password'); // Exclude password field from the response
           if(!users) {
            return res.status(404) .send('No Users found!')}
        res.json(users);
    } catch (error) {
        res.status(500).json({message: 'Error fetching users', error: error.message});
    }
};
 export const updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, email, password } = req.body;
    const userid = req.user.id;
    if (id != userid) {
        return res.status(401).json({ message: 'Sorry,you are not authorized to edit this User!' });
            }
            console.log(req.user);
            try {
        const user = await User.findOneAndUpdate({_id: id || userid}, { name, email, password },{ new: true });
        
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json({ message: 'User updated successfully', user });
    } catch (error) {
        res.status(500).json({ message: 'Error updating user', error: error.message });
    }};
    // else {
    //     console.log(req.user);
    //     console.log(id, userid);
    //     console.log(req.params.id);
    //     return res.status(401).json({ message: 'You are not authorized to edit this User!' });
    // }
export const updateUserProfile = async(req, res) => {
    const {id} = req.params;
    const userid = req.user.id;
    const {country, contact, bio} = req.body;
    if (id != userid) {
        return res.status(401) .json({message: 'you can only update your profile!'})
    }
    try {
    const userProfile = await User.findOneAndUpdate({_id: id || userid}, {country, contact, bio}, {new: true});
    if(!userProfile) {
        return res.status(404) .json({message:'user does not exist'})
    }}
    catch(error) {
        return res.status(500) .json({message: 'something went wrong, we are working on it pls!'})
    }
    };

export const deleteUser = async (req, res) => {
    const {id} = req.params;
    const userid = req.user.id;
    if (id !== userid.toString()) {
        return res.status(401) .json({message: 'sorry, you are not authorized to delete this user!'})
    }
     try {
        const deletedUser = await User.findByIdAndDelete(id);
        if (!deletedUser) {
            return res.status(404) .json({message: 'cannot delete User as User is not found!'});
                }
                res.status(200) .json({message: 'User deleted successfully',});
}

catch(error) {
    return res.status(500) .json({message: 'error deleting user', error: error.message})
}};
  


