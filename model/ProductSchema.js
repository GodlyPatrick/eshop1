import mongoose from 'mongoose'
const ProductSchema = new mongoose.Schema ({
    UserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    name: {
        type: String,
        required: true
    },
    size: {
        type: String,
        required: true

    },
    color: {
        type: String,
        required: true
    },
    price: {
        type: Number,    
        required: true
    },
}, {timestamp: true},)

const Product = mongoose.model('Product', ProductSchema)
export default Product