import mongoose from 'mongoose'
const CartItem =  new mongoose.Schema({
  ProductId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product'
  },

    Quantity: {
        type: Number,
        required: true,
        default: 1,
    },

    TotalCartItemPrice: {
        type: Number},    

        price:{
            type: Number
   
        }
    })

const CartSchema = new mongoose.Schema({
   UserId: {
           type: mongoose.Schema.Types.ObjectId,
           ref: 'User'
       },
  
    products: [CartItem],
    TotalCartPrice: {
        type: Number,
        }
})  

const Cart = mongoose.model('Cart', CartSchema)
export default Cart