'use client'
import React from 'react';

const Contact = () => {
  return (
      <div className="mx-6 md:mx-10 mt-10 my-10 bg-white border-2 border-pink-200 rounded-3xl shadow-xl flex flex-col md:flex-row overflow-hidden h-7/12 ">
      
        <div className="md:w-1/3 w-full flex justify-center items-center bg-pink-100 ">
          <img
            src="/contact.png"
            alt="cancer awareness"
            className="w-full h-11/12 object-contain drop-shadow-md rounded-xl"
          />
        </div>

        
        <div className="md:w-2/3 w-full py-10 px-8 flex flex-col items-center gap-6">
          <h1 className="text-4xl text-pink-600 font-bold mb-4">Contact Us</h1>
          
         
          <div className="w-10/12 flex flex-col text-gray-800">
            <label className=" mb-2 font-medium">Your Name</label>
            <input
              type="text"
              placeholder="Enter Your Name"
              className="h-12 w-full border-2 border-pink-200 rounded-2xl px-4 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>

         
          <div className="w-10/12 flex flex-col">
            <label className=" mb-2 text-gray-600 font-medium">Your Email</label>
            <input
              type="email"
              placeholder="Enter Your Email"
              className="h-12 w-full text-gray-800 border-2 border-pink-200 rounded-2xl px-4 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>

          
          <div className="w-10/12 flex flex-col">
            <label className="text-gray-600 mb-2 font-medium">Message</label>
            <textarea
              placeholder="Enter Your Message"
              className="h-32 w-full text-gray-800 border-2 border-pink-200 rounded-2xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300 resize-none"
            />
          </div>

        
          <button className="mt-4 bg-pink-400 text-black font-semibold py-3 px-8 rounded-2xl shadow-md hover:bg-pink-500 transition duration-300">
            Send Message
          </button>
        </div>
      </div>
 
  );
};

export default Contact;
