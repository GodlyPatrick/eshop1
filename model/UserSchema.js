import mongoose from 'mongoose';
const schema = mongoose.Schema;
const Userschema = new schema ({
    name: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    profile:{
        country: {
            type: String,
            },
        contact: {
            type: Number,
            },
        bio: {
            type: String,
        }

    }
 }, { timestamps: true },)

 const User = mongoose.model('User', Userschema);
export default User;
// This code defines a Mongoose schema for a User model with fields for name, email, and password. 
// The email and password fields are required, and timestamps will be automatically added to the documents.
//  The model is then exported for use in other parts of the application.
