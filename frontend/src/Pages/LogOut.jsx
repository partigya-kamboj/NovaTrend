import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";

export default function Logout() {

  const navigate = useNavigate();

  const [message, setMessage] = useState("");


  const handleLogout = () => {

    // Remove login status
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");

    setMessage("Logged out successfully ✓");


    setTimeout(() => {

      navigate("/login");

    }, 2000);

  };


  const handleCancel = () => {

    navigate("/");

  };


  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-5">


      {
        message && (

          <div className="fixed top-5 right-5 bg-[#0A263C] text-white px-6 py-3 rounded-xl shadow-xl z-50">

            {message}

          </div>

        )
      }


      <div className="bg-white shadow-md rounded-xl p-6 text-center max-w-md w-full">


        <div className="flex justify-center mb-3">

          <FiLogOut
            size={55}
            className="text-red-800"
          />

        </div>


        <h1 className="text-2xl font-bold text-[#0A263C]">

          Logout

        </h1>


        <p className="text-gray-500 mt-3">

          Are you sure you want to logout from your account?

        </p>


        <div className="flex gap-4 justify-center mt-6">


          <button
            onClick={handleLogout}
            className="
              px-6
              py-2
              rounded-lg
              bg-red-600
              text-white
              hover:bg-red-900
              transition
            "
          >

            Logout

          </button>


          <button
            onClick={handleCancel}
            className="
              px-6
              py-2
              rounded-lg
              border
              border-gray-300
              text-black
              hover:bg-gray-500
              transition
            "
          >

            Cancel

          </button>


        </div>


      </div>

    </div>

  );

}