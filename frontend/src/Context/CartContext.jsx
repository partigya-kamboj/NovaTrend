import { createContext, useState } from "react";

export const CartContext = createContext();


export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([]);


  // Add Product
  const addToCart = (product) => {
    setCart((prevCart) => [
      ...prevCart,
      product
    ]);
  };


  // Remove Product
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };


  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};