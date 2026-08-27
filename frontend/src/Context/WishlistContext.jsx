import { createContext, useState } from "react";

export const WishlistContext = createContext();


export const WishlistProvider = ({ children }) => {

  const [wishlist, setWishlist] = useState([]);


  const addToWishlist = (product) => {

    setWishlist((prevWishlist) => {

      const alreadyExist = prevWishlist.find(
        (item) => item.id === product.id
      );

      if(alreadyExist){
        return prevWishlist;
      }

      return [
        ...prevWishlist,
        product
      ];

    });

  };


  // Remove Product
  const removeFromWishlist = (id) => {

    setWishlist((prevWishlist) =>
      prevWishlist.filter(
        (item) => item.id !== id
      )
    );

  };


  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};