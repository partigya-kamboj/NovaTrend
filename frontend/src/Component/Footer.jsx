import React from "react";
import { 
  FiFacebook, 
  FiInstagram, 
  FiTwitter, 
  FiMail, 
  FiPhone 
} from "react-icons/fi";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#0A263C] text-white mt-2">
<div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
    <div>
          <h2 className="text-3xl font-extrabold">
            NovaTrend
          </h2>

          <p className="text-gray-300 mt-3 leading-relaxed">
            Upgrade your lifestyle with the latest fashion trends 
            and premium collections.
          </p>


          <div className="flex gap-4 mt-5">

            <FiFacebook 
              size={22}
              className="cursor-pointer hover:text-pink-400 transition"
            />

            <FiInstagram
              size={22}
              className="cursor-pointer hover:text-pink-400 transition"
            />

            <FiTwitter
              size={22}
              className="cursor-pointer hover:text-pink-400 transition"
            />

          </div>

        </div>
        <div>

          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-300">

            <li>
              <Link 
              to="/"
              className="hover:text-white"
              >
                Home
              </Link>
            </li>

            <li>
              <Link 
              to="/collection"
              className="hover:text-white"
              >
                Collection
              </Link>
            </li>

            <li>
              <Link 
              to="/offers"
              className="hover:text-white"
              >
                Offers
              </Link>
            </li>

            <li>
              <Link 
              to="/wishlist"
              className="hover:text-white"
              >
                Wishlist
              </Link>
            </li>

          </ul>

        </div>
        <div>

          <h3 className="text-xl font-semibold mb-4">
            Customer Support
          </h3>


          <ul className="space-y-3 text-gray-300">

            <li>
              <Link to="/orders">
                My Orders
              </Link>
            </li>

            <li>
              <Link to="/contact">
                Contact Us
              </Link>
            </li>

            <li>
              Privacy Policy
            </li>

            <li>
              Terms & Conditions
            </li>

          </ul>

        </div>
        <div>

          <h3 className="text-xl font-semibold mb-4">
            Contact
          </h3>


          <div className="space-y-3 text-gray-300">

            <p className="flex items-center gap-2">
              <FiMail/>
              support@novatrend.com
            </p>


            <p className="flex items-center gap-2">
              <FiPhone/>
              +91 98765 43210
            </p>


            <p>
              📍 India
            </p>

          </div>

        </div>


      </div>
      <div className="border-t border-gray-600 text-center py-4 text-gray-300">

        © 2026 NovaTrend. All Rights Reserved.

      </div>


    </footer>
  );
};


export default Footer;