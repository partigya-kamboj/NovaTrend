import React, { useContext, useState } from "react";
import { CartContext } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {

  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const [showPopup, setShowPopup] = useState(false);

  // Calculate total
  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );


  // Place Order
  const handlePlaceOrder = () => {

    // New order object
    const newOrder = {
      id: "ORD" + Date.now(),

      date: new Date().toLocaleDateString(),

      status: "Processing",

      items: cart,

      total: total
    };


    // Get existing orders
    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];


    // Save new order
    localStorage.setItem(
      "orders",
      JSON.stringify([
        ...existingOrders,
        newOrder
      ])
    );


    // Show success popup
    setShowPopup(true);

  };


  // Continue to My Orders
  const handleContinue = () => {

    setShowPopup(false);

    navigate("/orders");

  };


  return (

    <div className="min-h-screen bg-gray-100 px-6 py-10">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <h1 className="text-3xl font-bold text-[#0A263C] mb-8">
          Checkout
        </h1>


        <div className="grid md:grid-cols-3 gap-8">


          {/* Products */}

          <div className="md:col-span-2 bg-white rounded-2xl shadow-md p-6">

            <h2 className="text-2xl font-bold text-[#0A263C] mb-6">
              Order Summary
            </h2>


            {cart.length === 0 ? (

              <div className="text-center py-10">

                <h3 className="text-xl text-gray-500">
                  Your cart is empty
                </h3>

                <button
                  onClick={() => navigate("/collection")}
                  className="mt-5 bg-[#0A263C] text-white px-6 py-3 rounded-lg"
                >
                  Continue Shopping
                </button>

              </div>

            ) : (

              cart.map((item) => (

                <div
                  key={item.id}
                  className="flex items-center gap-5 border-b py-5"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />


                  <div className="flex-1">

                    <h3 className="text-lg font-semibold text-[#0A263C]">
                      {item.name}
                    </h3>

                    <p className="text-gray-500">
                      {item.category}
                    </p>

                  </div>


                  <p className="font-bold">
                    ₹{item.price}
                  </p>

                </div>

              ))

            )}

          </div>


          {/* Price Summary */}

          <div className="bg-white rounded-2xl shadow-md p-6 h-fit">

            <h2 className="text-xl font-bold text-[#0A263C] mb-6">
              Price Details
            </h2>


            <div className="flex justify-between mb-4">

              <span>
                Total Items
              </span>

              <span>
                {cart.length}
              </span>

            </div>


            <div className="flex justify-between text-lg font-bold border-t pt-4">

              <span>
                Total
              </span>

              <span>
                ₹{total}
              </span>

            </div>


            {/* Place Order */}

            <button
              onClick={handlePlaceOrder}
              disabled={cart.length === 0}
              className="w-full mt-6 bg-[#0A263C] text-white py-3 rounded-lg hover:bg-[#123B5B] transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Place Order
            </button>


            {/* Back to Cart */}

            <button
              onClick={() => navigate("/cart")}
              className="w-full mt-3 border border-[#0A263C] text-[#0A263C] py-3 rounded-lg hover:bg-gray-100"
            >
              Back to Cart
            </button>

          </div>


        </div>

      </div>


      {/* SUCCESS POPUP */}

      {showPopup && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-md text-center">


            {/* Success Icon */}

            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">

              <span className="text-3xl text-green-600">
                ✓
              </span>

            </div>


            <h2 className="text-2xl font-bold text-[#0A263C]">
              Order Placed Successfully!
            </h2>


            <p className="text-gray-500 mt-3">
              Your order has been placed successfully.
            </p>


            {/* Continue */}

            <button
              onClick={handleContinue}
              className="mt-6 bg-[#0A263C] text-white px-8 py-3 rounded-lg hover:bg-[#123B5B]"
            >
              Continue
            </button>


          </div>

        </div>

      )}

    </div>

  );

};

export default Checkout;