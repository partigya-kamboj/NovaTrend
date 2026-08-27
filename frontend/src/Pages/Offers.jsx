import { useNavigate } from "react-router-dom";

export default function Offers() {

  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#0A263C]">
            Exclusive Offers
          </h1>

          <p className="text-gray-500 mt-2">
            Discover the latest deals and discounts at NovaTrend.
          </p>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


          {/* Flat 50% OFF */}
          <div className="bg-white border rounded-2xl shadow-md p-6 hover:shadow-2xl hover:bg-gray-300 hover:-translate-y-2 hover:border-[#0A263C] cursor-pointer transition-all duration-300">

            <h2 className="text-2xl font-semibold text-[#0A263C]">
              Flat 50% OFF
            </h2>

            <p className="text-gray-600 mt-3">
              Available on selected fashion products.
            </p>

            <button
 onClick={()=>navigate("/collection?offer=50")}
 className="mt-5 bg-[#0A263C] text-white px-5 py-2 rounded-lg"
>
 View Offer
</button>

          </div>



          {/* Buy 2 Get 1 Free */}
          <div className="bg-white border rounded-2xl shadow-md p-6 hover:shadow-2xl hover:bg-gray-300 hover:-translate-y-2 hover:border-[#0A263C] cursor-pointer transition-all duration-300">

            <h2 className="text-2xl font-semibold text-[#0A263C]">
              Buy 2 Get 1 Free
            </h2>

            <p className="text-gray-600 mt-3">
              Valid on selected collections.
            </p>

            <button
              onClick={()=>navigate("/collection?collection=Trending")}
              className="mt-5 bg-[#0A263C] text-white px-5 py-2 rounded-lg"
            >
              View Offer
            </button>

          </div>



          {/* Free Shipping */}
          <div className="bg-white border rounded-2xl shadow-md p-6 hover:shadow-2xl hover:bg-gray-300 hover:-translate-y-2 hover:border-[#0A263C] cursor-pointer transition-all duration-300">

            <h2 className="text-2xl font-semibold text-[#0A263C]">
              Free Shipping
            </h2>

            <p className="text-gray-600 mt-3">
              On orders above ₹999.
            </p>

            <button
              onClick={()=>navigate("/collection")}
              className="mt-5 bg-[#0A263C] text-white px-5 py-2 rounded-lg"
            >
              View Offer
            </button>

          </div>



          {/* Extra ₹500 OFF */}
          <div className="bg-white border rounded-2xl shadow-md p-6 hover:shadow-2xl hover:bg-gray-300 hover:-translate-y-2 hover:border-[#0A263C] cursor-pointer transition-all duration-300">

            <h2 className="text-2xl font-semibold text-[#0A263C]">
              Extra ₹500 OFF
            </h2>

            <p className="text-gray-600 mt-3">
              On premium collections.
            </p>

            <button
              onClick={()=>navigate("/collection?collection=Featured")}
              className="mt-5 bg-[#0A263C] text-white px-5 py-2 rounded-lg"
            >
              View Offer
            </button>

          </div>


        </div>

      </div>
    </section>
  );
}