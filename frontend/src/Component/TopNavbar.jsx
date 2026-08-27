import { NavLink, useNavigate } from "react-router-dom";
import { useState,  useContext } from "react";
import { FaGift } from "react-icons/fa";
import { CartContext } from "../Context/CartContext";
import { WishlistContext } from "../Context/WishlistContext";
import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiShoppingBag
} from "react-icons/fi";

export default function TopNavbar() {

  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { cart} = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);


  const handleSearch = () => {

    if(search.trim() !== ""){
      navigate(`/collection?search=${search.trim()}`);
    }

  };


  const handleKeyDown = (e) => {
    if(e.key === "Enter"){
      handleSearch();
    }
  };


  return (
    <section className="w-full bg-white border-b">

      <div className="flex items-center justify-between py-4 h-16">


        <div className="flex items-center gap-2">
          <FiShoppingBag size={30} className="text-[#0A263C}" />
          <h1 className="text-3xl font-extrabold text-[#0A263C]">
            NovaTrend
          </h1>
        </div>


        <div className="flex items-center w-[550px] h-12 border rounded-lg overflow-hidden">

          <div className="px-4 text-gray-500">
            <FiSearch size={20}/>
          </div>


          <input
            type="text"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search for products, brands and more..."
            className="flex-1 outline-none text-gray-700"
          />


          <button
            onClick={handleSearch}
            className="bg-[#0A263C] h-full px-5 flex items-center justify-center text-white"
          >
            <FiSearch size={20}/>
          </button>


        </div>


        <div className="flex items-center gap-5 pr-4">

          <NavLink to="/wishlist">

  <div className="relative flex flex-col items-center text-[#0A263C] hover:text-purple-500">

    <div className="relative">
      <FiHeart size={20}/>

      {
        wishlist.length > 0 && (
          <span className="absolute -top-3 -right-3 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            {wishlist.length}
          </span>
        )
      }

    </div>

    <span>
      Wishlist
    </span>

  </div>

</NavLink>

          <NavLink to="/offers">
            <div className="flex flex-col items-center text-[#0A263C]  hover:text-purple-500">
              <FaGift size={20}/>
              <span>Offers</span>
            </div>
          </NavLink>


          <NavLink to="/cart">

  <div className="relative flex flex-col items-center text-[#0A263C]  hover:text-purple-500">

    <div className="relative">
      <FiShoppingCart size={20}/>

      {
        cart.length > 0 && (
          <span className="absolute -top-3 -right-3 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            {cart.length}
          </span>
        )
      }

    </div>

    <span>
      Cart
    </span>

  </div>

</NavLink>


        </div>

      </div>

    </section>
  );
}