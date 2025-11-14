"use client"
import React from "react";
import { Heart, Users, Shield, Sparkles } from 'lucide-react';
const Mainpage = () => {
  return (

    <div className="my-8">

      <h1 className="text-2xl md:text-3xl font-extrabold  text-pink-600 text-center  tracking-wide">
          Cancer Awareness & Support
        </h1>

  
        <div className="slider-container text-xl text-gray-700 bg-pink-300 h-12 items-center justify-center my-10 py-3">
          <div className="group">
           <p className="x">💞 Check your loved ones</p>
<p className="x">🤝 Someone needs you</p>
<p className="x">🎗 Early detection saves lives</p>
<p className="x">🌸 Health is wealth, stay aware</p>
<p className="x">💖 Spread love, spread awareness</p>
<p className="x">🩺 Prevention is better than cure</p>
<p className="x">🌟 Small steps can save lives</p>
<p className="x">🎗 Together we fight cancer</p>

           <p className="x">💞 Check your loved ones</p>
<p className="x">🤝 Someone needs you</p>
<p className="x">🎗 Early detection saves lives</p>
<p className="x">🌸 Health is wealth, stay aware</p>
<p className="x">💖 Spread love, spread awareness</p>
<p className="x">🩺 Prevention is better than cure</p>
<p className="x">🌟 Small steps can save lives</p>
<p className="x">🎗 Together we fight cancer</p>

          </div>
        </div>
      
    <div className="mx-6 md:mx-10 mt-10 bg-white border-2 border-pink-200 rounded-3xl shadow-xl flex flex-col md:flex-row overflow-hidden h-7/12 ">

   
      <div className="md:w-1/3 w-full flex justify-center items-center bg-pink-50 p-6 ">
        <img
          src="/maipage.png"
          alt="cancer awareness"
          className="w-11/12 h-11/12 object-contain drop-shadow-md"
        />
      </div>

    <div className="md:w-2/3 w-full py-12 px-8 flex flex-col items-center justify-center gap-8 relative">
      
   
      <div className="absolute top-0 right-0 w-32 h-32 bg-pink-200 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-300 rounded-full blur-3xl opacity-20"></div>
      
      {/* Badge */}
      <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-600 px-5 py-2 rounded-full text-sm font-semibold shadow-sm">
        <Sparkles className="w-4 h-4" />
        <span>Stronger Together</span>
      </div>
      
      {/* Main Heading */}
      <h1 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-center leading-tight max-w-4xl relative z-10">
        <span className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent">
          Cancer awareness isn't just about information —
        </span>
        <br />
        <span className="bg-gradient-to-r from-pink-500 via-pink-600 to-pink-500 bg-clip-text text-transparent ">
          it's about standing together
        </span>
      </h1>

      {/* Subheading */}
      <p className="text-base md:text-lg text-gray-600 text-center max-w-3xl leading-relaxed px-4">
        We believe in early detection, emotional support, and giving strength to every person fighting this battle. 
        <span className="font-semibold text-pink-600"> When communities unite, hope grows stronger</span>, 
        and no one has to face their journey alone.
      </p>

      <div className="flex flex-wrap justify-center gap-4 mt-6 w-full max-w-2xl">
        <button className=" flex-1 w-70 px-6 py-4 rounded-2xl   bg-pink-300  hover:bg-pink-400  text-gray-800  shadow-lg hover:shadow-2xl  hover:scale-105 hover:-translate-y-1 flex flex-col items-center gap-2 transition duration-300">
          <Heart className="w-6 h-6 " />
          <span className="text-lg font-bold">Awareness</span>
        </button>

         <button className=" flex-1 md:w-70 px-6 py-4 rounded-2xl   bg-pink-300  hover:bg-pink-400 transition duration-300 text-gray-800  shadow-lg hover:shadow-2xl  hover:scale-105 hover:-translate-y-1 flex flex-col items-center gap-2 ">
          <Users className="w-6 h-6 " />
          <span className="text-lg font-bold">Support</span>
        </button>

        <button className=" md:flex-1 md:w-140 w-50 px-6 py-4 rounded-2xl   bg-pink-300  hover:bg-pink-400 transition duration-300 text-gray-800  shadow-lg hover:shadow-2xl  hover:scale-105 hover:-translate-y-1 flex flex-col items-center gap-2">
          <Shield className="w-6 h-6 " />
          <span className="text-lg font-bold">Prevention</span>
        </button>
      </div>

     
       <button className=" flex-1 md:w-50 px-6 py-4 rounded-2xl   bg-pink-300  hover:bg-pink-400 transition text-gray-800  shadow-lg hover:shadow-2xl  hover:scale-105 hover:-translate-y-1 flex flex-col items-center gap-2">
        
          Learn More
          
        
        <div className="absolute inset-0 bg-white opacity-0  "></div>
      </button>

     
    </div>
    </div>
    </div>
  );
};

export default Mainpage;
