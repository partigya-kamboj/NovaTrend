import { useNavigate } from "react-router-dom";
import React, { useContext } from "react";
import { FiHeart } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { CartContext } from "../Context/CartContext";
import { WishlistContext } from "../Context/WishlistContext";
import toast from "react-hot-toast";
const ProductCard = ({ product }) => {
     const navigate = useNavigate();
const { addToWishlist } = useContext(WishlistContext);
const { addToCart } = useContext(CartContext);

  return (
  <div
    onClick={() => navigate(`/product/${product.id}`)}
    className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden cursor-pointer relative"
  >
    {/* Discount */}
    {product.discount && (
      <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-3 py-1 rounded-full z-20">
        {product.discount} OFF
      </span>
    )}

    {/* Wishlist */}
    <button
      onClick={(e) => {
        e.stopPropagation();
        addToWishlist(product);
         toast.success("❤️ Added to Wishlist");
        navigate("/wishlist");
      }}
      className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-red-500 hover:text-white transition z-20"
    >
      <FiHeart size={18} />
    </button>

    {/* Product Image */}
    <img
      src={product.image}
      alt={product.name}
      className="w-full h-72 object-cover hover:scale-105 transition duration-300"
    />

    {/* Collection */}
    <span className="absolute top-56 left-3 bg-[#0A263C] text-white text-xs px-3 py-1 rounded-full">
      {product.collection}
    </span>

    {/* Product Info */}
    <div className="p-4">
      <p className="text-sm text-gray-500">
        {product.category}
      </p>

      <h2 className="text-lg font-semibold text-[#0A263C] mt-1">
        {product.name}
      </h2>

      <div className="flex items-center gap-1 mt-2">
        <FaStar className="text-yellow-400" />
        <span>{product.rating}</span>
      </div>

      <div className="flex gap-3 mt-3">
        <span className="text-xl font-bold text-[#0A263C]">
          ₹{product.price}
        </span>

        <span className="text-gray-400 line-through">
          ₹{product.oldPrice}
        </span>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-4">
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
            toast.success("🛒 Product added to Cart");
            navigate("/cart");
          }}
          className="flex-1 bg-[#0A263C] text-white py-2 rounded-lg hover:bg-[#123b5c] transition"
        >
          Add To Cart
        </button>
      </div>
    </div>
  </div>
);
}  
export default ProductCard;