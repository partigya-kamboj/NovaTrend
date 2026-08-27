import React from "react";
import { FiShoppingBag, FiUsers, FiAward } from "react-icons/fi";
import { Typewriter } from "react-simple-typewriter";


export default function About() {

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-10">

         <h1 className="text-4xl font-bold text-[#0A263C]">
  About{" "}
  <span className="text-purple-600">
    <Typewriter
      words={["NovaTrend"]}
      loop={false}
      cursor
      cursorStyle="|"
      typeSpeed={120}
      deleteSpeed={80}
      delaySpeed={1000}
    />
  </span>
</h1>
          <p className="text-gray-500 text-xl mt-3">
            Your destination for fashion, lifestyle and modern trends.
          </p>

        </div>
    

        <div className="bg-white rounded-xl p-6 text-center border border-[#0A263C]/60 shadow-[0_0_15px_rgba(10,38,60,0.15)] hover:shadow-[0_0_25px_rgba(20,38,60,0.35)] hover:-translate-y-2 transition-all duration-300 ">

          <h2 className="text-3xl font-bold text-[#0A263C]">
            Who We Are
          </h2>

          <p className="text-black text-xl mt-4 leading-7">
            NovaTrend is an online shopping platform where you can
            discover trendy fashion, footwear, accessories and lifestyle
            products. We focus on providing quality products with a
            smooth and enjoyable shopping experience.
          </p>
          </div>

<div className="grid md:grid-cols-3 gap-6 mt-8">
<div className="bg-white rounded-xl p-6 text-center border border-[#0A263C]/60 shadow-[0_0_15px_rgba(10,38,60,0.15)] hover:shadow-[0_0_25px_rgba(20,38,60,0.35)] hover:-translate-y-2 transition-all duration-300 ">

            <FiShoppingBag
              size={40}
              className="mx-auto text-[#0A263C]"
            />

            <h3 className="text-2xl text-purple-600 font-semibold mt-4">
              Wide Collection
            </h3>

            <p className="text-black text-xl mt-2">
              Explore fashion, beauty, footwear and more.
            </p>

          </div>
        <div className="bg-white rounded-xl p-6 text-center border border-[#0A263C]/60 shadow-[0_0_15px_rgba(10,38,60,0.15)] hoveradow-[0_0_25px_rgba(20,38,60,0.35)] hover:-translate-y-2 transition-all duration-300 ">

            <FiUsers
              size={40}
              className="mx-auto text-[#0A263C]"
            />

            <h3 className="text-2xl text-purple-600 font-semibold mt-4">
              Customer First
            </h3>

            <p className="text-black text-xl mt-2">
              We focus on making shopping simple and convenient.
            </p>

          </div>
           <div className="bg-white rounded-xl p-6 text-center border border-[#0A263C]/60 shadow-[0_0_15px_rgba(10,38,60,0.15)] hover:shadow-[0_0_25px_rgba(20,38,60,0.35)] hover:-translate-y-2 transition-all duration-300 ">

            <FiAward
              size={40}
              className="mx-auto text-[#0A263C]"
            />

            <h3 className="text-2xl text-purple-600 font-semibold mt-4">
              Quality Products
            </h3>

            <p className="text-black text-xl mt-2">
              Bringing trusted products and latest trends.
            </p>

          </div>


       
          </div>


        </div>


      </div>

    
  );
}

        

       

       



          

            



         


        