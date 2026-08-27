import React, { useEffect, useState,useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FiHeart, FiTrash2, FiArrowLeft } from "react-icons/fi";
import { WishlistContext } from "../Context/WishlistContext";


export default function Wishlist() {
  const navigate = useNavigate();
const { wishlist, removeFromWishlist } = useContext(WishlistContext);
return (

    <div className="min-h-screen bg-gray-100 py-10 px-8">
      <button
              onClick={()=>navigate("/collection")}
              className="flex items-center gap-2 text-[#0A263C] text-xl hover:text-amber-600 font-semibold mb-6 hover:underline"
            >
              <FiArrowLeft />
              Continue Shopping
            </button>
      


      <div className="max-w-6xl mx-auto">


        <h1 className="text-3xl font-bold text-[#0A263C] mb-8 flex items-center gap-2">

          <FiHeart 
            size={40}
            className="text-pink-500 fill-pink-500"
          />

          My Wishlist ({wishlist.length})

        </h1>





        <div className="bg-white rounded-xl shadow-md p-8">



        {
          wishlist.length === 0 ?


          (

            <div className="text-center py-16">


              <FiHeart

                size={60}

                className="mx-auto text-gray-300 hover:text-pink-500 hover:fill-pink-500 hover:scale-125 transition-all duration-300"

              />



              <h2 className="text-2xl font-semibold text-[#0A263C] mt-5">

                Your Wishlist is Empty

              </h2>



              <p className="text-gray-500 mt-2">

                Save your favourite products here

              </p>



            </div>


          )


          :



          (

            <div className="grid md:grid-cols-3 gap-6">


            {
              wishlist.map((item)=> (


                <div
                  key={item.id}
                  className="border rounded-xl p-4 shadow-md"
                >


                  <img

                    src={item.image}

                    alt={item.name}

                    className="w-full h-48 object-cover rounded-lg"

                  />



                  <h3 className="font-semibold text-lg mt-3 text-[#0A263C]">

                    {item.name}

                  </h3>



                  <p className="text-gray-500">

                    ₹{item.price}

                  </p>




                  <button

                   onClick={()=>removeFromWishlist(item.id)}

                    className="mt-4 flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition"

                  >

                    <FiTrash2/>

                    Remove

                  </button>




                </div>


              ))
            }


            </div>


          )

        }



        </div>


      </div>


    </div>

  );
}