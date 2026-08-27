import React from "react";
import { useEffect } from "react";
import api from "./api";
import { Routes, Route, useLocation } from "react-router-dom";
import TopNavbar from "./Component/TopNavbar";
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";
import Home from "./Pages/Home";
import Cart from "./Pages/Cart";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Settings from "./Pages/Settings";
import Wishlist from "./Pages/Wishlist";
import LogOut from "./Pages/LogOut";
import About from "./Pages/About";
import Profile from "./Pages/Profile";
import Offers from "./Pages/Offers";
import MyOrders from "./Pages/MyOrders";
import Security from "./Pages/Security";
import Address from "./Pages/Address";
import Payment from "./Pages/Payment";
import Notification from "./Pages/Notification";
import Contact from "./Pages/Contact";
import ProductCard from "./Component/ProductCard";
import Collection from "./Pages/Collection";
import ProductDetails from "./Pages/ProductDetails";
import Checkout from "./Pages/CheckOut";
export default function App() {
  const location = useLocation();
useEffect(() => {
    api
      .get("/")
      .then((res) => {
        console.log("Backend Response:", res.data);
      })
      .catch((err) => {
        console.log("Backend Error:", err);
      });
  }, []);
  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      {!hideNavbar && (
        <>
          <TopNavbar />
          <Navbar />
        
        </>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/settings" element={<Settings/>}/>
        <Route path="/wishlist" element={<Wishlist/>}/>
        <Route path="/logout" element={<LogOut/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/offers" element={<Offers/>}/>
        <Route path="/orders"element={<MyOrders/>}/>
        <Route path="/security" element={<Security/>}/>
        <Route path="/address"element={<Address/>}/>
        <Route path="/payment" element={<Payment/>}/>
        <Route path="/notification" element={<Notification/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path ="/productcard" element={<ProductCard/>}/>
        <Route path="/collection" element={<Collection/>}/>
      <Route path="/product/:id" element={<ProductDetails/>}/>
      <Route path="/checkout" element={<Checkout/>}/>
        
      </Routes>
        <Footer/>
    </>
  );
}