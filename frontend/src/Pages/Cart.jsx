import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { FiTrash2, FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const Cart = () => {

  const { cart, removeFromCart } = useContext(CartContext);

  const navigate = useNavigate();


  // Checkout function
  const handleCheckout = () => {

    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {

      // User already logged in
      navigate("/address");

    } else {

      // User is not logged in
      navigate("/login", {
        state: {
          from: "/address"
        }
      });

    }

  };


  return (

    <div className="min-h-screen bg-gray-100 p-8">


      {/* Continue Shopping */}

      <button
        onClick={() => navigate("/collection")}
        className="flex items-center gap-2 text-[#0A263C] text-xl hover:text-amber-600 font-semibold mb-6 hover:underline"
      >

        <FiArrowLeft />

        Continue Shopping

      </button>



      {/* Heading */}

      <h1 className="text-3xl font-bold text-[#0A263C] mb-8">

        My Cart

      </h1>



      {

        cart.length === 0 ? (

          <div className="bg-white rounded-xl p-10 text-center shadow">

            <h2 className="text-xl text-gray-500">

              Your Cart is Empty

            </h2>

          </div>

        ) : (

          <div className="grid md:grid-cols-3 gap-8">


            {/* Cart Products */}

            <div className="md:col-span-2 space-y-5">


              {

                cart.map((item) => (

                  <div
                    key={item.id}
                    className="bg-white rounded-xl shadow p-5 flex gap-5 items-center"
                  >


                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-28 h-28 object-cover rounded-lg"
                    />



                    <div className="flex-1">

                      <h2 className="text-xl font-semibold text-[#0A263C]">

                        {item.name}

                      </h2>


                      <p className="text-gray-500">

                        {item.category}

                      </p>


                      <p className="font-bold text-lg mt-2">

                        ₹{item.price}

                      </p>

                    </div>



                    {/* Remove */}

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:scale-110 transition"
                    >

                      <FiTrash2 size={22} />

                    </button>


                  </div>

                ))

              }


            </div>



            {/* Order Summary */}

            <div className="bg-white rounded-xl shadow p-6 h-fit">


              <h2 className="text-xl font-bold text-[#0A263C] mb-5">

                Order Summary

              </h2>



              <div className="flex justify-between mb-3">

                <span>Total Items</span>

                <span>

                  {cart.length}

                </span>

              </div>



              <div className="flex justify-between font-bold text-lg">

                <span>Total</span>

                <span>

                  ₹
                  {
                    cart.reduce(
                      (total, item) => total + item.price,
                      0
                    )
                  }

                </span>

              </div>



              {/* Checkout Button */}

              <button
                onClick={handleCheckout}
                className="w-full mt-6 bg-[#0A263C] text-white py-3 rounded-lg hover:bg-[#123b59]"
              >

                Proceed to Checkout

              </button>


            </div>


          </div>

        )

      }


    </div>

  );

};


export default Cart;