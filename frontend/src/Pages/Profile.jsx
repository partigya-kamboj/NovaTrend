import LoginImage from "../assets/login.png";
import { Link } from "react-router-dom";
export default function Profile() {
  return (
    <section className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#0A263C]">
            My Account
          </h1>
          <p className="text-gray-500 mt-2">
            Manage your profile and account settings
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row items-center gap-8">
      <div className="flex flex-col items-center">
      <img src={LoginImage} alt="Profile"className="w-56 h-56 rounded-full object-cover border-4 border-[#0A263C]"/>
      <button className="mt-4 bg-[#0A263C] hover:bg-gray-600 text-white px-5 py-2 rounded-lg hover:bg-[#133d5d]">
              Change Photo
            </button>

          </div>
          <div className="flex-3">

            <h2 className="text-3xl font-bold text-[#0A263C]">
              Partigya Kamboj
            </h2>

            <p className="text-gray-600 mt-2">
              📧 partigya@gmail.com
            </p>

            <p className="text-gray-600">
              📞 +91 9876543210
            </p>

            <button className="mt-6 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-900">
              Edit Profile
            </button>

          </div>

        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-10">

    <Link to="/orders">
  <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-md text-center cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-green-500">
    <div className="text-4xl">🛒</div>
    <h3 className="mt-4 font-semibold text-lg text-[#0A263C]">
      MyOrders
    </h3>
  </div>
</Link>

  <Link to="/wishlist">
  <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-md text-center cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-green-500">
    <div className="text-4xl">🛒</div>
    <h3 className="mt-4 font-semibold text-lg text-[#0A263C]">
      Wishlist
    </h3>
  </div>
</Link>

  <Link to="/cart">
  <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-md text-center cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-green-500">
    <div className="text-4xl">🛒</div>
    <h3 className="mt-4 font-semibold text-lg text-[#0A263C]">
      Cart
    </h3>
  </div>
</Link>

  
  <Link to="/address">
  <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-md text-center cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-green-500">
    <div className="text-4xl">🛒</div>
    <h3 className="mt-4 font-semibold text-lg text-[#0A263C]">
      Address
    </h3>
  </div>
</Link>

  <Link to="/payment">
  <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-md text-center cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-green-500">
    <div className="text-4xl">🛒</div>
    <h3 className="mt-4 font-semibold text-lg text-[#0A263C]">
      Payment
    </h3>
  </div>
</Link>

   
</div>
</div>

    </section>
  );
}