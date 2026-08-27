import React from "react";

const Notification = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="bg-[#0A263C] text-white rounded-2xl p-6 shadow-lg mb-8">

          <h1 className="text-3xl font-bold">
            Notifications
          </h1>

          <p className="mt-2 text-gray-200">
            Manage your notification preferences
          </p>

        </div>


        {/* Notification Cards */}
        <div className="grid md:grid-cols-2 gap-6">


          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition">

            <div className="text-4xl">
              🔔
            </div>

            <h2 className="text-xl font-semibold text-[#0A263C] mt-4">
              Order Updates
            </h2>

            <p className="text-gray-500 mt-2">
              Get notifications about your order status and delivery updates.
            </p>


            <button className="mt-5 bg-[#0A263C] text-white px-5 py-2 rounded-lg">
              Enable
            </button>

          </div>



          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition">

            <div className="text-4xl">
              📢
            </div>

            <h2 className="text-xl font-semibold text-[#0A263C] mt-4">
              Offers & Deals
            </h2>

            <p className="text-gray-500 mt-2">
              Receive updates about discounts, offers and new arrivals.
            </p>


            <button className="mt-5 bg-[#0A263C] text-white px-5 py-2 rounded-lg">
              Enable
            </button>

          </div>



          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition">

            <div className="text-4xl">
              ✉️
            </div>

            <h2 className="text-xl text-[#0A263C] font-semibold mt-4">
              Email Notifications
            </h2>

            <p className="text-gray-500 mt-2">
              Manage promotional and account related emails.
            </p>


            <button className="mt-5 bg-[#0A263C] text-white px-5 py-2 rounded-lg">
              Enable
            </button>

          </div>



          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition">

            <div className="text-4xl">
              📱
            </div>

            <h2 className="text-xl text-[#0A263C] font-semibold mt-4">
              Push Notifications
            </h2>

            <p className="text-gray-500 mt-2">
              Allow app notifications for important updates.
            </p>


            <button className="mt-5 bg-[#0A263C] text-white px-5 py-2 rounded-lg">
              Enable
            </button>

          </div>


        </div>

      </div>

    </div>
  );
};

export default Notification;