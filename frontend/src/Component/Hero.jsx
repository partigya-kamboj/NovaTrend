import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import heroVideo from "../assets/hero.mp4";
import { FaChevronRight } from "react-icons/fa";

export default function Hero() {
  const [isHover, setIsHover] = useState(true);
  const navigate = useNavigate();

  return (
    <section
      className="relative h-screen overflow-hidden group"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      {/* Background Video */}
      <video
        className="w-full h-screen object-cover absolute inset-0 transition-all duration-700 group-hover:blur-sm group-hover:scale-105"
        src={heroVideo}
        autoPlay
        loop
        muted
        playsInline
      ></video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Hero Content */}
      <div className="relative z-10 h-screen flex items-center justify-center">
        <div className="text-center text-white">
          <p className="text-xl md:text-base tracking-[5px] text-yellow-400 uppercase mb-2">
            New Collection
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-8">
            Upgrade Your Lifestyle Today
          </h1>

          {/* Shop Now */}
          <button
            onClick={() => navigate("/collection")}
            className="inline-flex items-center gap-3 bg-amber-500 text-[#0A263C] px-6 py-3 font-semibold hover:bg-[#0A263C] hover:text-white transition-all duration-300"
          >
            Shop Now
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

