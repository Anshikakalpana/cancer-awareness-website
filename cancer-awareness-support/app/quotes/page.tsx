"use client";
import React, { useEffect, useState } from "react";

const Quotes = () => {
  const [quote, setQuote] = useState<any>(null);

  const getQuote = async () => {
    try {
      const apiKey = process.env.NEXT_PUBLIC_APIKEY!;

      const response = await fetch(
        "https://api.api-ninjas.com/v2/quotes?category=strength",

        {
          headers: {
            "X-Api-Key": apiKey,
          },
        }
      );

      const data = await response.json();
      setQuote(data[0]);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <div className="text-black h-full my-28">
      <div className="mx-6 md:mx-10 mt-10 bg-white border-2 border-pink-200 rounded-3xl shadow-xl flex flex-col md:flex-row overflow-hidden h-full">
        
      
        <div className="md:w-2/3 w-full flex flex-col items-center justify-center gap-8 p-10">
          {quote ? (
            <div className="text-center">
              <h2 className="text-xl md:text-2xl font-semibold text-pink-700">
                {quote.quote}
              </h2>
              <p className="mt-4 text-gray-700">— {quote.author}</p>
            </div>
          ) : (
            <p>Loading...</p>
          )}
        </div>

      
        <div className="md:w-1/3 w-full flex justify-center items-center bg-pink-50 p-6">
          <img
            src="/quotes.png"
            alt="cancer awareness"
            className="max-w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default Quotes;
