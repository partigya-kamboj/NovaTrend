import React, { useState } from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [popup, setPopup] = useState("");



  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };



  const handleSubmit = (e) => {
    e.preventDefault();


    if (
      formData.name === "" ||
      formData.email === "" ||
      formData.message === ""
    ) {
      setPopup("Please fill all details!");

      setTimeout(() => {
        setPopup("");
      }, 3000);

      return;
    }



    setPopup("Message sent successfully ✓");


    setFormData({
      name: "",
      email: "",
      message: ""
    });



    setTimeout(() => {
      setPopup("");
    }, 3000);

  };



  return (
    <div className="min-h-screen bg-gray-100 p-8">


      {
        popup && (
          <div className="fixed top-6 right-6 bg-[#0A263C] text-white px-6 py-4 rounded-xl shadow-xl z-50">
            {popup}
          </div>
        )
      }



      <div className="max-w-5xl mx-auto">


        <div className="bg-[#0A263C] text-white rounded-2xl p-8 shadow-lg mb-8">

          <h1 className="text-3xl font-bold">
            Contact Us
          </h1>

          <p className="mt-2 text-gray-200">
            We are here to help you. Get in touch with us anytime.
          </p>

        </div>



        <div className="grid md:grid-cols-2 gap-8">



          <div className="bg-white rounded-2xl shadow-md p-6">


            <h2 className="text-2xl font-bold text-[#0A263C] mb-6">
              Get In Touch
            </h2>



            <a 
              href="mailto:support@novatrend.com"
              className="flex items-center gap-4 mb-5"
            >

              <div className="bg-[#0A263C] text-white p-3 rounded-full">
                <FiMail/>
              </div>

              <div>
                <h3 className="font-semibold">
                  Email
                </h3>

                <a
  href="mailto:support@novatrend.com"
  className="text-gray-500 hover:text-[#0A263C] cursor-pointer transition"
>
  support@novatrend.com
</a>
              </div>

            </a>




            <a
              href="tel:+9198765xxxxx"
              className="flex items-center gap-4 mb-5"
            >

              <div className="bg-[#0A263C] text-white p-3 rounded-full">
                <FiPhone/>
              </div>

              <div>

                <h3 className="font-semibold">
                  Phone
                </h3>

                <p className="text-gray-500">
                  +91 98765xxxxx
                </p>

              </div>


            </a>





            <a
              href="https://maps.google.com/?q=Yamunanagar,Haryana"
              target="_blank"
              className="flex items-center gap-4"
            >

              <div className="bg-[#0A263C] text-white p-3 rounded-full">
                <FiMapPin/>
              </div>


              <div>

                <h3 className="font-semibold">
                  Address
                </h3>

                <p className="text-gray-500">
                  Yamunanagar, Haryana, India
                </p>

              </div>


            </a>



          </div>





          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-md p-6"
          >


            <h2 className="text-2xl font-bold text-[#0A263C] mb-6">
              Send Message
            </h2>



            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg mb-4"
            />



            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full border p-3 rounded-lg mb-4"
            />



            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows="4"
              className="w-full border p-3 rounded-lg mb-4"
            ></textarea>



            <button
              type="submit"
              className="bg-[#0A263C] text-white px-6 py-3 rounded-lg hover:bg-[#123b59] transition"
            >
              Send Message
            </button>


          </form>



        </div>


      </div>


    </div>
  );
};


export default Contact;