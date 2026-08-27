import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineBars3 } from "react-icons/hi2";
import { FiUser } from "react-icons/fi";
import { GiLipstick , GiRunningShoe,GiClothes} from "react-icons/gi";
import {FaFemale,FaMale,FaLaptop,FaBook,FaGamepad,FaShoppingBag,FaSchool} from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { FaChevronRight, } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";
import {
  FiHeart,
  FiPackage,
  FiSettings,
  FiLogOut
} from "react-icons/fi";
export default function Navbar() {
   const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
    const [showAccount, setShowAccount] = useState(false);
  return (
    <section className="bg-[#0A263C]">
      <div className="flex justify-between items-center h-12 px-10">
     <div className="flex items-center gap-12 text-white font-semibold text-lg">
      <div className="relative">
  <div className="flex items-center gap-2">
  <HiOutlineBars3
    size={20}
    className="cursor-pointer"
    onClick={() => setShowDropdown(!showDropdown)}
  />
  <span>Shop by Categories</span>
</div>

  {showDropdown && (
    <div className="absolute top-full left-0 w-64 bg-white text-black rounded-md shadow-xl py-2 z-50">
    <NavLink
 to="/collection?category=Women"
 onClick={() => setShowDropdown(false)}
  className="flex justify-between items-center px-4 py-3 hover:bg-[#0A263C] hover:text-white transition-all duration-200"
>
  <div className="flex items-center gap-3">
    <FaFemale />
    <span>Women's Fashion</span>
  </div>
<FaChevronRight size={12} />
</NavLink>
     <NavLink
  to="/collection?category=Men"
    onClick={() => setShowDropdown(false)}
 className="flex justify-between items-center px-4 py-2.5 hover:bg-[#0A263C] hover:text-white transition-all duration-200">
   <FaMale /><span>Men's Fashion</span> <FaChevronRight size={12} />
  </NavLink>
 
 <NavLink
 to="/collection?category=Footwear"
    onClick={() => setShowDropdown(false)}
  className="flex justify-between items-center px-4 py-2.5 hover:bg-[#0A263C] hover:text-white transition-all duration-200">
   <GiRunningShoe /><span>FootWear</span> <FaChevronRight size={12} />
  </NavLink>
 <NavLink
  to={`/collection?category=${encodeURIComponent("Beauty & Personal Care")}`}
    onClick={() => setShowDropdown(false)}
  className="flex justify-between items-center px-4 py-2.5 hover:bg-[#0A263C] hover:text-white transition-all duration-200"> 
    <GiLipstick/><span>Beauty & Personal Care</span> <FaChevronRight size={12} />
  </NavLink>
  <NavLink
to="/collection?category=Kids-wear"
    onClick={() => setShowDropdown(false)}
  className="flex justify-between items-center px-4 py-2.5 hover:bg-[#0A263C] hover:text-white transition-all duration-200"> 
    <GiClothes/><span>Kids-Wear</span> <FaChevronRight size={12} />
  </NavLink>
   <NavLink
  to="/collection?category=School Bags"
    onClick={() => setShowDropdown(false)}
  className="flex justify-between items-center px-4 py-2.5 hover:bg-[#0A263C] hover:text-white transition-all duration-200"> 
    <FaSchool/><span>School-Bags</span> <FaChevronRight size={12} />
  </NavLink>
   <NavLink
to="/collection?category=Fashion Bags"
    onClick={() => setShowDropdown(false)}
  className="flex justify-between items-center px-4 py-2.5 hover:bg-[#0A263C] hover:text-white transition-all duration-200"> 
    <FaShoppingBag/><span>Shopping-Bags</span> <FaChevronRight size={12} />
  </NavLink>
  <NavLink
 to="/collection?category=Electronics"
    onClick={() => setShowDropdown(false)}
 className="flex justify-between items-center px-4 py-2.5 hover:bg-[#0A263C] hover:text-white transition-all duration-200">
  <FaLaptop/> <span>Electronics</span> <FaChevronRight size={12} />
  </NavLink>
  <NavLink
to={`/collection?category=${encodeURIComponent("Toys & Games")}`}
    onClick={() => setShowDropdown(false)}
   className="flex justify-between items-center px-4 py-2.5 hover:bg-[#0A263C] hover:text-white transition-all duration-200">
 <FaGamepad/>  <span>Toys & Games</span> <FaChevronRight size={12} />
  </NavLink>

  
<NavLink
to={`/collection?category=${encodeURIComponent("Books & Stationery")}`}
    onClick={() => setShowDropdown(false)}
   className="flex justify-between items-center px-4 py-2.5 hover:bg-[#0A263C] hover:text-white transition-all duration-200">

   <FaBook/> <span>Book & Stationary</span> <FaChevronRight size={12} />
  </NavLink>
 </div>
  )}
</div>
<NavLink to="/collection" className="hover:text-orange-400 transition">
            Collection
          </NavLink>
          <NavLink
            to="/"
            className="hover:text-orange-400 transition"
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className="hover:text-orange-400 transition"
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className="hover:text-orange-400 transition"
          >
            Contact
          </NavLink>
         

        </div>

        {/* Right Side */}
      
   <div
  className="relative">
<div className="relative">
  <div
    className="flex items-center gap-2 text-white cursor-pointer hover:text-orange-400 transition"
    onClick={() => setShowAccount(!showAccount)}>
      <FiUser size={22} />
    <div className="flex flex-col leading-4">
      <span className="text-[11px]">Hello, Sign In</span>

      <div className="flex items-center gap-1">
        <span className="text-[14px] font-bold">Account</span>
        <FaChevronDown size={10} />
      </div>
    </div>
  </div>
  </div>

 {showAccount && (
  <div className="absolute right-0 top-full w-72 bg-[#0A263C] rounded-xl shadow-2xl overflow-hidden border border-gray-700 z-50">

    {/* Header */}
    <div className="px-5 py-4 border-b border-gray-700">
      <h2 className="text-xl font-bold text-white">
        My Account
      </h2>

      <p className="text-sm text-gray-300 mt-1">
        Welcome to NovaTrend
      </p>
    </div>

    {/* Profile */}
    <NavLink to="/profile" className="flex items-center gap-3 px-5 py-4 text-white hover:bg-white hover:text-[#0A263C] transition-all duration-300">
      <FiUser size={20} />
      <span>Profile</span>
    </NavLink>

    {/* Wishlist */}
    <NavLink to="/wishlist" className="flex items-center gap-3 px-5 py-4 text-white hover:bg-white hover:text-[#0A263C] transition-all duration-300">
      <FiHeart size={20} />
      <span>Wishlist</span>
    </NavLink>

    {/* Orders */}
    <NavLink to="/orders" className="flex items-center gap-3 px-5 py-4 text-white hover:bg-white hover:text-[#0A263C] transition-all duration-300">
      <FiPackage size={20} />
      <span>My Orders</span>
    </NavLink>

    {/* Settings */}
    <NavLink to="/settings" className="flex items-center gap-3 px-5 py-4 text-white hover:bg-white hover:text-[#0A263C] transition-all duration-300">
      <FiSettings size={20} />
      <span>Settings</span>
    </NavLink>

    <div className="border-t border-gray-700"></div>

    {/* Logout */}
    <NavLink to="/logout" className="flex items-center gap-3 px-5 py-4 text-red-300 hover:bg-red-500 hover:text-white transition-all duration-300">
      <FiLogOut size={20} />
      <span>Logout</span>
    </NavLink>

  </div>
)}
</div>
</div>
    </section>
  );
}
  