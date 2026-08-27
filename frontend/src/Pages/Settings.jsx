import React, { useState } from "react";
import { Link } from "react-router-dom";
import {FiUser,FiLock,FiMapPin,FiCreditCard,FiBell,} from "react-icons/fi";
export default function Settings() {
const [activeTab, setActiveTab] = useState("Profile");
const menuItems = [
    {
      name: "Profile",
      icon: <FiUser />
    },
    {
      name: "Security",
      icon: <FiLock />
    },
    {
      name: "Address",
      icon: <FiMapPin />
    },
    {
      name: "Payment",
      icon: <FiCreditCard />
    },
    {
      name: "Notification",
      icon: <FiBell />
    },
   
  ];
 return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-[#0A263C] mb-8">
        Settings
      </h1>
<div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg flex overflow-hidden">

        <div className="w-72 bg-[#0A263C] p-5">

          <h2 className="text-xl font-bold text-white mb-6">
            My Account
          </h2>
{
  menuItems.map((item, index) => {

   if (item.name === "Profile" || item.name === "Security" || item.name==="Address" || item.name==="Payment" || item.name === "Notification") {
  return (
    <Link
  key={index}
  to={
    item.name === "Profile"
      ? "/profile"
      : item.name === "Security"
      ? "/security"
      : item.name === "Address"
      ? "/address"
      : item.name === "Payment"
      ? "/payment"
      : item.name === "Notification"
      ? "/notification"
      : "/"
  }
  className="w-full flex items-center gap-4 px-4 py-3 rounded-lg mb-2 text-white hover:bg-white hover:text-[#0A263C] transition"
>
      {item.icon}
      <span>{item.name}</span>
    </Link>
  );
}

    return (
      <button
        key={index}
        onClick={() => setActiveTab(item.name)}
        className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg mb-2 transition
        ${
          activeTab === item.name
            ? "bg-white text-[#0A263C]"
            : "text-white hover:bg-white hover:text-[#0A263C]"
        }`}
      >
        {item.icon}
        <span>{item.name}</span>
      </button>
    );

  })
}
</div>
<div className="flex-1 p-8">
     <h2 className="text-2xl font-bold text-[#0A263C]">
            {activeTab}
          </h2>
     <div className="mt-6">
            {
              activeTab === "Profile" && (
                <div>
                  <h3 className="text-xl font-semibold">
                    Profile
                  </h3>

                  <p className="text-gray-500 mt-2">
                    Manage your name, email and phone number.
                  </p>
                </div>
              )
            }{
              activeTab === "Security" && (
               <Link to="/security">
  <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-md text-center cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-[#0A263C]">
    <div className="text-4xl">🔒</div>

    <h3 className="mt-4 font-semibold text-lg text-[#0A263C]">
      Security
    </h3>

    <p className="text-gray-500 mt-2">
      Manage your account security
    </p>
  </div>
</Link>
              )
            } 
    {
  activeTab === "Address" && (
    <Link to="/address">
      <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-md text-center cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-[#0A263C]">

        <div className="text-4xl">📍</div>

        <h3 className="mt-4 font-semibold text-lg text-[#0A263C]">
          Address
        </h3>

        <p className="text-gray-500 mt-2">
          Manage your saved addresses
        </p>

      </div>
    </Link>
  )
}
 {
  activeTab === "Payment" && (
    <Link to="/payment">
      <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-md text-center cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-[#0A263C]">

        <div className="text-4xl">📍</div>

        <h3 className="mt-4 font-semibold text-lg text-[#0A263C]">
          Payment
        </h3>

        <p className="text-gray-500 mt-2">
          Manage your Transactions here...!
        </p>

      </div>
    </Link>
  )
}
  {
              activeTab === "Notification" && (
               <Link to="/notification">
  <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-md text-center cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-[#0A263C]">
    <div className="text-4xl">🔒</div>

    <h3 className="mt-4 font-semibold text-lg text-[#0A263C]">
      Notification
    </h3>

    <p className="text-gray-500 mt-2">
      Manage your product related Notifications here....!
    </p>
  </div>
</Link>
              )
            }
</div>

        </div>


      </div>

    </div>
  );
}