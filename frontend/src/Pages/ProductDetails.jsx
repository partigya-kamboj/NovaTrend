import React, { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { product } from "../data/Product";
import { FaStar } from "react-icons/fa";
import { CartContext } from "../Context/CartContext";
import { WishlistContext } from "../Context/WishlistContext";
import ProductCard from "../Component/ProductCard";
import toast from "react-hot-toast";
const ProductDetails = () => {
  const { id } = useParams();

  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const singleProduct = product.find(
    (item) => item.id === Number(id)
  );

  const [size, setSize] = useState("M");

  if (!singleProduct) {
    return (
      <h1 className="text-center text-3xl mt-20">
        Product Not Found
      </h1>
    );
  }

  const relatedProducts = product
    .filter(
      (item) =>
        item.category === singleProduct.category &&
        item.id !== singleProduct.id
    )
    .slice(0, 4);

  return (
    <div className="bg-black text-white min-h-screen">

      <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-2 gap-12">

        {/* LEFT */}

        <div>

          <div className="bg-[#111827] rounded-3xl p-8">

            <img
              src={singleProduct.image}
              alt={singleProduct.name}
              className="w-full h-[550px] object-contain"
            />

          </div>

        </div>

        {/* RIGHT */}

        <div>

          <p className="uppercase tracking-widest text-gray-400">
            {singleProduct.category}
          </p>

          <h1 className="text-5xl font-black mt-3">
            {singleProduct.name}
          </h1>

          <div className="flex items-center gap-2 mt-5">

            <FaStar className="text-yellow-400"/>
            <FaStar className="text-yellow-400"/>
            <FaStar className="text-yellow-400"/>
            <FaStar className="text-yellow-400"/>
            <FaStar className="text-gray-500"/>

            <span className="text-gray-400">
              ({singleProduct.rating || 4.8})
            </span>

          </div>

          <div className="mt-6 flex items-center gap-5">

            <h2 className="text-5xl font-bold">
              ₹{singleProduct.price}
            </h2>

            <span className="line-through text-gray-500 text-2xl">
              ₹{singleProduct.oldPrice}
            </span>

          </div>

          <div className="mt-8">

            <h3 className="text-lg mb-4">
              Select Size
            </h3>

            <div className="flex gap-4">

              {["S","M","L","XL"].map((item)=>(
                <button
                  key={item}
                  onClick={()=>setSize(item)}
                  className={`w-14 h-14 rounded-lg border ${
                    size===item
                    ? "bg-white text-black"
                    : "border-gray-600"
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>

          </div>

          <div className="flex gap-5 mt-10">

          <button
  onClick={() => {
    addToCart(singleProduct);

    toast.success("🛒 Product added to Cart!", {
      duration: 2000,
      style: {
        borderRadius: "12px",
        background: "#0A263C",
        color: "#fff",
      },
    });
  }}
  className="flex-1 bg-white text-black py-4 rounded-xl font-bold hover:bg-gray-200"
>
  Add To Cart
</button>
            <button
  onClick={() => {
    addToWishlist(singleProduct);

    toast.success("❤️ Added to Wishlist!", {
      duration: 2000,
      style: {
        borderRadius: "12px",
        background: "#0A263C",
        color: "#fff",
      },
    });
  }}
  className="border border-white px-8 rounded-xl hover:bg-white hover:text-black transition"
>
  Wishlist
</button>
          </div>

          <div className="mt-10 border-t border-gray-700 pt-8">

            <h3 className="text-2xl font-bold mb-4">
              Description
            </h3>

            <p className="text-gray-400 leading-8">

              Premium quality product made with high quality material.
              Comfortable to wear, stylish look, lightweight and perfect
              for daily wear.

            </p>

            <ul className="list-disc ml-6 mt-6 space-y-3 text-gray-400">

              <li>100% Original Product</li>
              <li>Cash on Delivery Available</li>
              <li>Easy 7 Days Return</li>

            </ul>

          </div>

        </div>

      </div>

      {/* RELATED PRODUCTS */}

      <div className="max-w-7xl mx-auto px-8 pb-20">

        <h2 className="text-4xl font-bold text-center mb-10">
          Related Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {relatedProducts.map((item)=>(
            <ProductCard
              key={item.id}
              product={item}
            />
          ))}

        </div>

      </div>

    </div>
  );
};

export default ProductDetails;