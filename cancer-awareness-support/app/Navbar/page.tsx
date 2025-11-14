"use client";
import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full px-4 py-4 flex items-center justify-between bg-pink-100 shadow-md h-20 relative">
      
      {/* LOGO */}
      <img 
        src="/logo2.png"
        alt="Cancer Awareness"
        className="w-40 h-30"
      />

      {/* DESKTOP MENU */}
      <div className="hidden md:flex gap-8 text-lg font-semibold text-pink-600">
        <a href="mainpage" className="hover:text-pink-800 transition">Home</a>
          <a href="dashboard" className="hover:text-pink-800 transition">Donate</a>
        <a href="quotes" className="hover:text-pink-800 transition">Quotes</a>
        <a href="contactus" className="hover:text-pink-800 transition">Contact</a>
      
      </div>

      {/* HAMBURGER - MOBILE */}
      <button
        className="md:hidden text-pink-600 text-3xl"
        onClick={() => setOpen(!open)}
      >
        {open ? "✖" : "☰"}
      </button>

      {/* SMALL POPUP MENU */}
      {open && (
        <div className="absolute top-20 right-4 bg-white shadow-xl rounded-xl 
                        py-4 px-6 flex flex-col gap-4 text-lg font-semibold 
                        text-pink-600 md:hidden w-48 z-50">
            <a href="mainpage" className="hover:text-pink-800 transition">Home</a>
          <a href="dashboard" className="hover:text-pink-800 transition">Donate</a>
        <a href="quotes" className="hover:text-pink-800 transition">Quotes</a>
        <a href="contactus" className="hover:text-pink-800 transition">Contact</a>
      
        </div>
      )}
    </nav>
  );
};

export default Navbar;
