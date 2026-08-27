import React, { useState } from "react";
import { IoChevronDown } from "react-icons/io5";
import { FiX } from "react-icons/fi";

const MyOrders = () => {

  const [status, setStatus] = useState("All Orders");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [trackOrder, setTrackOrder] = useState(null);


  // Load orders from localStorage
  const [orders, setOrders] = useState(() => {

    const savedOrders = localStorage.getItem("orders");

    return savedOrders
      ? JSON.parse(savedOrders)
      : [];

  });


  // Filter Orders
  const filteredOrders = orders.filter((order) => {

    const orderId = String(
      order.orderId || order.id || ""
    );

    return (
      (status === "All Orders" || order.status === status) &&
      orderId.toLowerCase().includes(search.toLowerCase())
    );

  });


  return (

    <div className="min-h-screen bg-gray-100 px-6 py-10">


      {/* Heading */}

      <div className="bg-[#0A263C] rounded-2xl p-8 text-white shadow-lg mb-8">

        <h1 className="text-3xl font-bold">
          My Orders
        </h1>

        <p className="text-gray-300 mt-2">
          Track and manage your orders
        </p>

      </div>



      {/* Search + Filter */}

      <div className="grid md:grid-cols-3 gap-5 mb-8">


        {/* Search */}

        <input
          type="text"
          placeholder="Search Order ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="md:col-span-2 bg-[#0A263C] text-white placeholder-gray-300 px-6 py-4 rounded-xl outline-none"
        />


        {/* Status Filter */}

        <div className="relative">

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full bg-[#0A263C] text-white px-6 py-4 rounded-xl outline-none appearance-none"
          >

            <option>All Orders</option>
            <option>Processing</option>
            <option>Shipped</option>
            <option>Delivered</option>
            <option>Cancelled</option>

          </select>


          <IoChevronDown
            className="absolute right-5 top-1/2 -translate-y-1/2 text-white pointer-events-none"
          />

        </div>

      </div>



      {/* Orders */}

      {filteredOrders.length === 0 ? (

        <div className="bg-white rounded-2xl shadow-md p-12 text-center">

          <h2 className="text-2xl font-bold text-[#0A263C]">
            No Orders Found
          </h2>

          <p className="text-gray-500 mt-2">
            You haven't placed any orders yet.
          </p>

        </div>

      ) : (

        filteredOrders.map((order) => (

          <div
            key={order._id || order.id}
            className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 hover:shadow-xl transition mb-6"
          >


            {/* Order Header */}

            <div className="flex justify-between items-center">

              <div>

                <h2 className="text-xl font-bold text-[#0A263C]">
                  Order #{order.orderId || order.id}
                </h2>


                <p className="text-gray-500 mt-2">
                  Order Date : {order.date}
                </p>

              </div>



              {/* Status */}

              <span
                className={`px-4 py-2 rounded-full font-semibold
                ${
                  order.status === "Delivered"
                    ? "bg-green-100 text-green-700"
                    : order.status === "Processing"
                    ? "bg-yellow-100 text-yellow-700"
                    : order.status === "Shipped"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-red-100 text-red-700"
                }`}
              >

                {order.status}

              </span>

            </div>



            {/* Products */}

            {order.items && order.items.length > 0 && (

              <div className="mt-6 border-t pt-5">


                {order.items.map((item) => (

                  <div
                    key={item.id}
                    className="flex items-center gap-4 mb-4"
                  >


                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />


                    <div>

                      <h3 className="font-semibold text-[#0A263C]">
                        {item.name}
                      </h3>


                      <p className="text-gray-500">
                        {item.category}
                      </p>


                      <p className="font-bold mt-1">
                        ₹{item.price}
                      </p>

                    </div>

                  </div>

                ))}



                {/* Total */}

                <div className="flex justify-between border-t pt-4 mt-4">

                  <span className="font-semibold">
                    Total Amount
                  </span>


                  <span className="font-bold text-lg text-[#0A263C]">
                    ₹{order.total}
                  </span>

                </div>

              </div>

            )}



            {/* Buttons */}

            <div className="flex gap-4 mt-6">


              {/* View Details */}

              <button
                onClick={() => setSelectedOrder(order)}
                className="border border-[#0A263C] text-[#0A263C] px-5 py-2 rounded-xl hover:bg-[#0A263C] hover:text-white transition"
              >
                View Details
              </button>



              {/* Track Order */}

              <button
                onClick={() => setTrackOrder(order)}
                className="bg-[#0A263C] text-white px-5 py-2 rounded-xl hover:bg-[#143b59] transition"
              >
                Track Order
              </button>


            </div>

          </div>

        ))

      )}



      {/* ========================= */}
      {/* VIEW DETAILS POPUP */}
      {/* ========================= */}

      {selectedOrder && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-lg relative">


            {/* Close */}

            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute right-5 top-5 text-gray-500 hover:text-red-500"
            >

              <FiX size={24} />

            </button>



            <h2 className="text-2xl font-bold text-[#0A263C]">
              Order Details
            </h2>



            <p className="mt-4">
              <b>Order ID:</b>{" "}
              {selectedOrder.orderId || selectedOrder.id}
            </p>


            <p className="mt-2">
              <b>Date:</b>{" "}
              {selectedOrder.date}
            </p>


            <p className="mt-2">
              <b>Status:</b>{" "}
              {selectedOrder.status}
            </p>


            <p className="mt-2">
              <b>Total:</b>{" "}
              ₹{selectedOrder.total}
            </p>



            {/* Products inside popup */}

            {selectedOrder.items &&
              selectedOrder.items.length > 0 && (

                <div className="mt-5 border-t pt-4">

                  <h3 className="font-bold text-[#0A263C] mb-3">
                    Products
                  </h3>


                  {selectedOrder.items.map((item) => (

                    <div
                      key={item.id}
                      className="flex items-center gap-3 mb-3"
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded-lg"
                      />


                      <div>

                        <p className="font-semibold">
                          {item.name}
                        </p>

                        <p className="text-gray-500">
                          ₹{item.price}
                        </p>

                      </div>

                    </div>

                  ))}

                </div>

              )}



            <button
              onClick={() => setSelectedOrder(null)}
              className="mt-6 bg-[#0A263C] text-white px-6 py-2 rounded-lg"
            >
              Close
            </button>


          </div>

        </div>

      )}



      {/* ========================= */}
      {/* TRACK ORDER POPUP */}
      {/* ========================= */}

      {trackOrder && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-lg relative">


            {/* Close */}

            <button
              onClick={() => setTrackOrder(null)}
              className="absolute right-5 top-5 text-gray-500 hover:text-red-500"
            >

              <FiX size={24} />

            </button>



            <h2 className="text-2xl font-bold text-[#0A263C]">
              Track Order
            </h2>



            <p className="text-gray-500 mt-2">
              Order #{trackOrder.orderId || trackOrder.id}
            </p>



            <div className="mt-6 space-y-5">


              {/* Order Placed */}

              <div className="flex items-center gap-4">

                <div className="w-4 h-4 rounded-full bg-green-500"></div>


                <div>

                  <h3 className="font-semibold">
                    Order Placed
                  </h3>

                  <p className="text-gray-500 text-sm">
                    Your order has been placed successfully.
                  </p>

                </div>

              </div>



              {/* Shipped */}

              <div className="flex items-center gap-4">

                <div
                  className={`w-4 h-4 rounded-full ${
                    trackOrder.status === "Shipped" ||
                    trackOrder.status === "Delivered"
                      ? "bg-green-500"
                      : "bg-gray-300"
                  }`}
                ></div>


                <div>

                  <h3 className="font-semibold">
                    Shipped
                  </h3>

                  <p className="text-gray-500 text-sm">
                    Your order will be shipped soon.
                  </p>

                </div>

              </div>



              {/* Delivered */}

              <div className="flex items-center gap-4">

                <div
                  className={`w-4 h-4 rounded-full ${
                    trackOrder.status === "Delivered"
                      ? "bg-green-500"
                      : "bg-gray-300"
                  }`}
                ></div>


                <div>

                  <h3 className="font-semibold">
                    Delivered
                  </h3>

                  <p className="text-gray-500 text-sm">
                    Your order will be delivered to you.
                  </p>

                </div>

              </div>


            </div>



            <button
              onClick={() => setTrackOrder(null)}
              className="mt-7 bg-[#0A263C] text-white px-6 py-2 rounded-lg"
            >
              Close
            </button>


          </div>

        </div>

      )}

    </div>

  );

};

export default MyOrders;