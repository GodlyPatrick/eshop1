import Product from "../model/ProductSchema.js";
import Cart from "../model/CartSchema.js";

export const CreateCart = async (req, res) => {
  const { productId } = req.params;
  const user = req.user;
  try {
    //check if product is in the collection
    const product = await Product.findById(productId);
    if (!product) {
      return res
        .status(400)
        .json({ message: "product not found or out of stock!" });
    }
    //check if the user has a cart
    let cart = await Cart.findOne({ UserId: user._id });
    if (!cart) {
      cart = new Cart({
        UserId: user._id,
        products: [{ ProductId: productId, Quantity: 1, price: product.price }],
      });
    } else {
      //check if the product is in the cart
      const existingcart = cart.products.find(
        item => item.ProductId.toString() === productId);
      if (existingcart) existingcart.Quantity += 1;
      else {
        cart.products.push({
          products: [
            { ProductId: productId, Quantity: 1, price: Product.price },
          ],
        });
      }
    }
    //update the totalcartitem price
    cart.products.forEach((item) => {
      item.TotalCartItemPrice = item.Quantity * item.price
    });
    //update the Totalcartprice
    cart.TotalCartPrice = cart.products.reduce(
      (sum, item) => sum + item.TotalCartItemPrice, 0);
      await cart.save();
    res.status(200).json({ message: "Cart created successfully", cart });

  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating cart", error: error.message });
  }
};

export default CreateCart;
