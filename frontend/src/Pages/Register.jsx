import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff
} from "react-icons/fi";


const Register = () => {


  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);


  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });


  const [message, setMessage] = useState("");



  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };



  const showPopup = (msg) => {

    setMessage(msg);

    setTimeout(() => {
      setMessage("");
    }, 3000);

  };



  const handleRegister = (e) => {

    e.preventDefault();


    if(
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ){

      showPopup("Please fill all fields!");

      return;
    }



    if(!formData.email.includes("@")){

      showPopup("Enter valid email!");

      return;
    }



    if(formData.password.length < 6){

      showPopup("Password must be 6 characters!");

      return;
    }



    if(formData.password !== formData.confirmPassword){

      showPopup("Passwords do not match!");

      return;
    }



    showPopup("Registration successful ✓");



    setFormData({

      name:"",
      email:"",
      password:"",
      confirmPassword:""

    });


  };



  return (


    <section className="min-h-[calc(100vh-100px)] flex items-center justify-center bg-white py-6">



      {
        message && (

          <div className="fixed top-5 right-5 bg-white text-[#0A263C] px-6 py-3 rounded-xl shadow-xl z-50 font-semibold">

            {message}

          </div>

        )
      }





      <div className="bg-[#0A263C] w-full max-w-lg p-4 rounded-2xl shadow-xl">



        <h1 className="text-xl font-bold text-center text-white mb-1">
          Create Account
        </h1>


        <p className="text-center text-white mb-2">
          Register to get started
        </p>





        <form 
          onSubmit={handleRegister}
          className="space-y-1"
        >




          {/* Name */}

          <div>

            <label className="block mb-0.5 font-semibold text-white">
              Full Name
            </label>


            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-1.5">

              <FiUser className="text-white text-xl mr-3"/>


              <input

                type="text"

                name="name"

                value={formData.name}

                onChange={handleChange}

                placeholder="Enter your name"

                className="w-full outline-none text-white bg-transparent"

              />


            </div>


          </div>







          {/* Email */}

          <div>


            <label className="block mb-0.5 font-semibold text-white">
              Email Address
            </label>


            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-1.5">


              <FiMail className="text-white text-xl mr-3"/>


              <input

                type="email"

                name="email"

                value={formData.email}

                onChange={handleChange}

                placeholder="Enter your email"

                className="w-full outline-none text-white bg-transparent"

              />


            </div>


          </div>








          {/* Password */}


          <div>


            <label className="block mb-0.5 font-semibold text-white">
              Password
            </label>


            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-1.5">


              <FiLock className="text-white text-xl mr-3"/>



              <input

                type={
                  showPassword 
                  ? "text" 
                  : "password"
                }

                name="password"

                value={formData.password}

                onChange={handleChange}

                placeholder="Enter password"

                className="w-full outline-none text-white bg-transparent"

              />



              <button

                type="button"

                onClick={() =>
                  setShowPassword(!showPassword)
                }

              >

              {

                showPassword ?

                <FiEyeOff className="text-xl text-white"/>

                :

                <FiEye className="text-xl text-white"/>

              }


              </button>


            </div>


          </div>









          {/* Confirm Password */}


          <div>


            <label className="block mb-1 font-semibold text-white">
              Confirm Password
            </label>



            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-1.5">


              <FiLock className="text-white text-xl mr-3"/>



              <input

                type={
                  showConfirmPassword
                  ? "text"
                  : "password"
                }

                name="confirmPassword"

                value={formData.confirmPassword}

                onChange={handleChange}

                placeholder="Confirm password"

                className="w-full outline-none text-white bg-transparent"

              />



              <button

                type="button"

                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }

              >

              {

                showConfirmPassword ?

                <FiEyeOff className="text-xl text-white"/>

                :

                <FiEye className="text-xl text-white"/>

              }


              </button>


            </div>


          </div>








          {/* Register Button */}


          <button

            type="submit"

            className="w-full bg-white text-black py-2 rounded-lg font-semibold hover:bg-gray-400"

          >

            Register

          </button>







          <div className="my-1 flex items-center gap-1">


            <div className="h-px bg-white flex-1"></div>


            <span className="text-white text-sm">
              OR
            </span>


            <div className="h-px bg-white flex-1"></div>


          </div>









          {/* Social Buttons */}


          <div className="grid grid-cols-2 gap-2">


            <button

              type="button"

              onClick={() =>
                window.location.href="https://accounts.google.com"
              }

              className="border border-gray-300 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-400 transition"

            >

              <FcGoogle size={18}/>

              Google

            </button>





            <button

              type="button"

              onClick={() =>
                window.location.href="https://www.facebook.com/login"
              }

              className="border border-gray-300 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-400 transition"

            >

              <FaFacebook 
                className="text-blue-600"
                size={18}
              />

              Facebook

            </button>



          </div>








          <p className="text-center mt-2 text-purple-300">

            Already have an account?{" "}

            <Link
              to="/login"
              className="text-white font-semibold hover:underline"
            >
              Login
            </Link>

          </p>




        </form>


      </div>


    </section>


  );
};


export default Register;