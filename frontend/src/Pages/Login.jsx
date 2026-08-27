import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import loginImg from "../assets/login.png";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState("");
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const showPopup = (msg) => {
    setMessage(msg);
     setTimeout(() => {
    setMessage("");
    }, 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // Empty fields
    if (!formData.email || !formData.password) {
      showPopup("Please fill all fields!");
      return;
    }

    // Email validation
    if (!formData.email.includes("@")) {
      showPopup("Enter a valid email!");
      return;
    }

    // Password validation
    if (formData.password.length < 6) {
      showPopup("Password must be minimum 6 characters!");
      return;
    }

    // ==============================
    // SAVE LOGIN STATUS
    // ==============================

    localStorage.setItem("isLoggedIn", "true");

    localStorage.setItem("userEmail", formData.email);

    // Save user
    const userData = {
      email: formData.email,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    // Remember Me
    if (remember) {
      localStorage.setItem("rememberMe", "true");
    } else {
      localStorage.removeItem("rememberMe");
    }

    // Success message
    showPopup("Login successful ✓");

    // Clear form
    setFormData({
      email: "",
      password: "",
    });

    // ==============================
    // REDIRECT
    // ==============================

    setTimeout(() => {
      /*
        Agar user checkout se login page par aaya tha,
        to login ke baad directly checkout par jayega.
      */

      if (location.state?.from) {
        navigate(location.state.from, {
          replace: true,
        });
      } else {
        navigate("/", {
          replace: true,
        });
      }
    }, 800);
  };

  return (
    <section className="min-h-screen bg-white flex items-center justify-center px-4 py-6">

      {/* ================= POPUP ================= */}

      {message && (
        <div className="fixed top-6 right-6 bg-[#0A263C] text-white px-6 py-3 rounded-xl shadow-xl z-50">
          {message}
        </div>
      )}

      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

        {/* ================= LEFT SIDE ================= */}

        <div className="bg-[#0A263C] flex flex-col justify-center items-center p-8 text-white">

          <img
            src={loginImg}
            alt="Login"
            className="w-56 mb-5"
          />

          <h2 className="text-3xl font-bold mb-3 text-center">
            Welcome to NovaTrend
          </h2>

          <p className="text-center text-gray-300 leading-7">
            Discover the latest fashion trends,
            exclusive collections and premium brands.
          </p>

        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="flex items-center justify-center p-8">

          <div className="w-full max-w-md">

            <h1 className="text-3xl font-bold text-[#0A263C] mb-2">
              Welcome Back 👋
            </h1>

            <p className="text-gray-500 mb-6">
              Sign in to continue shopping.
            </p>

            <form
              onSubmit={handleLogin}
              className="space-y-4"
            >

              {/* ================= EMAIL ================= */}

              <div>

                <label className="block mb-2 font-semibold text-[#0A263C]">
                  Email Address
                </label>

                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#0A263C]">

                  <FiMail className="text-gray-500 text-xl mr-3" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full outline-none"
                  />

                </div>

              </div>

              {/* ================= PASSWORD ================= */}

              <div>

                <label className="block mb-2 font-semibold text-[#0A263C]">
                  Password
                </label>

                <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-[#0A263C]">

                  <FiLock className="text-gray-500 text-xl mr-3" />

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full outline-none"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword ? (
                      <FiEyeOff className="text-xl text-gray-500" />
                    ) : (
                      <FiEye className="text-xl text-gray-500" />
                    )}
                  </button>

                </div>

              </div>

              {/* ================= REMEMBER ME ================= */}

              <div className="flex items-center gap-2">

                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) =>
                    setRemember(e.target.checked)
                  }
                />

                <span className="text-sm text-gray-600">
                  Remember Me
                </span>

              </div>

              {/* ================= LOGIN BUTTON ================= */}

              <button
                type="submit"
                className="w-full bg-[#0A263C] text-white py-2 rounded-lg font-semibold hover:bg-[#123B5B] transition"
              >
                Login
              </button>

              {/* ================= OR ================= */}

              <div className="flex items-center gap-3">

                <div className="flex-1 h-px bg-gray-300"></div>

                <span className="text-gray-500 text-sm">
                  OR
                </span>

                <div className="flex-1 h-px bg-gray-300"></div>

              </div>

              {/* ================= GOOGLE / FACEBOOK ================= */}

              <div className="grid grid-cols-2 gap-3">

                <button
                  type="button"
                  onClick={() =>
                    window.location.href =
                      "https://accounts.google.com"
                  }
                  className="border border-gray-300 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-400 transition"
                >

                  <FcGoogle size={18} />

                  Google

                </button>

                <button
                  type="button"
                  onClick={() =>
                    window.location.href =
                      "https://www.facebook.com/login"
                  }
                  className="border border-gray-300 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-400 transition"
                >

                  <FaFacebook
                    className="text-blue-600"
                    size={18}
                  />

                  Facebook

                </button>

              </div>

            </form>

            {/* ================= REGISTER ================= */}

            <p className="text-center mt-4 text-purple-600">

              Don't have an account?{" "}

              <Link
                to="/register"
                className="text-[#0A263C] font-semibold hover:underline"
              >
                Register
              </Link>

            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Login;