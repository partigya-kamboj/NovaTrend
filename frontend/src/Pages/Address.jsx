import React, { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Address = () => {

  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    city: "",
    pincode: "",
    fullAddress: ""
  });

  const [savedAddress, setSavedAddress] = useState(null);


  const handleSave = () => {

    // Check all fields
    if (
      !address.name ||
      !address.phone ||
      !address.city ||
      !address.pincode ||
      !address.fullAddress
    ) {
      alert("Please fill all address details!");
      return;
    }

    setSavedAddress(address);
    setShowForm(false);

  };


  return (

   
<div className="max-w-6xl mx-auto mt-8">
<div className="bg-[#0A263C] text-white rounded-2xl p-6 shadow-lg">
 <h1 className="text-3xl font-bold">
          My Addresses
        </h1>
<p className="text-gray-300 mt-2">
          Manage your shipping and billing addresses.
        </p>
</div>
<div className="flex justify-center items-center min-h-[70vh] mt-12">{
          savedAddress ? (
<div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-2xl">
<h2 className="text-2xl font-bold text-[#0A263C]">
                Saved Address
              </h2>
 <p className="mt-4">
                👤 {savedAddress.name}
              </p>

              <p>
                📞 {savedAddress.phone}
              </p>

              <p>
                📍 {savedAddress.fullAddress}, {savedAddress.city}
              </p>

              <p>
                PIN: {savedAddress.pincode}
              </p>
              <div className="flex flex-wrap gap-3 mt-5">
                 <button
                  onClick={() => setShowForm(true)}
                  className="bg-[#0A263C] text-white px-6 py-2 rounded-lg hover:bg-[#123B5B] transition">
                  Edit Address
                </button>
 <button onClick={() => navigate("/checkout")}
                  className="bg-amber-600 text-white px-6 py-2 rounded-lg hover:bg-amber-700 transition">
                  Continue to Checkout
                </button>

              </div>


            </div>


          ) : (


            /* Add Address */

            <div className="w-full max-w-2xl bg-white rounded-2xl border-2 border-dashed border-gray-300 shadow-md p-12 flex flex-col items-center">


              <div className="w-24 h-24 rounded-full bg-[#0A263C]/10 flex items-center justify-center mb-6">

                <FaMapMarkerAlt className="text-5xl text-[#0A263C]" />

              </div>


              <h2 className="text-3xl font-bold text-[#0A263C]">
                Add New Address
              </h2>


              <p className="text-gray-500 text-center text-lg mt-4">
                Save your delivery address for faster checkout
              </p>


              <button
                onClick={() => setShowForm(true)}
                className="mt-8 bg-[#0A263C] text-white px-8 py-3 rounded-xl hover:bg-[#123B5B] transition"
              >
                Add Address
              </button>


            </div>

          )
        }


      </div>



      {/* Address Form Modal */}

      {
        showForm && (

          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">


            <div className="bg-white rounded-2xl p-8 w-[90%] max-w-lg">


              <h2 className="text-2xl font-bold text-[#0A263C] mb-5">
                Add Address
              </h2>


              {
                Object.keys(address).map((key) => (

                  <input
                    key={key}
                    placeholder={key}
                    value={address[key]}
                    onChange={(e) =>
                      setAddress({
                        ...address,
                        [key]: e.target.value
                      })
                    }
                    className="w-full border p-3 rounded-lg mb-3"
                  />

                ))
              }


              {/* Modal Buttons */}

              <div className="flex gap-3">

                <button
                  onClick={handleSave}
                  className="bg-[#0A263C] text-white px-6 py-3 rounded-lg hover:bg-[#123B5B] transition"
                >
                  Save Address
                </button>


                <button
                  onClick={() => setShowForm(false)}
                  className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
                >
                  Cancel
                </button>

              </div>


            </div>

          </div>

        )
      }


    </div>

  );

};

export default Address;