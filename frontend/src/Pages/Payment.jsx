import React from "react";
import { FaCreditCard } from "react-icons/fa";

const Payment = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-[#0A263C] text-white rounded-2xl p-6 shadow-lg">
          <h1 className="text-3xl font-bold">Payment Methods</h1>

          <p className="text-gray-300 mt-2">
            Manage your saved payment methods for faster and secure checkout.
          </p>
        </div>

        {/* Empty State */}
        <div className="mt-12 flex justify-center">
          <div className="w-full max-w-2xl bg-white rounded-2xl border-2 border-dashed border-gray-300 shadow-md p-12 flex flex-col items-center hover:border-[#0A263C] hover:shadow-xl transition-all duration-300">

            <div className="w-24 h-24 rounded-full bg-[#0A263C]/10 flex items-center justify-center mb-6">
              <FaCreditCard className="text-5xl text-[#0A263C]" />
            </div>

            <h2 className="text-3xl font-bold text-[#0A263C]">
              Add Payment Method
            </h2>

            <p className="text-gray-500 text-center text-lg mt-4 leading-8">
              Save your debit or credit card for
              <br />
              faster and secure payments.
            </p>

            <button className="mt-8 bg-[#0A263C] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#123d5e] transition-all duration-300">
              Add Card
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Payment;