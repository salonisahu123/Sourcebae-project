import React from "react";
import ButtonHAI from "./ButtonHAI";

const ATS = () => {
  return (
    <div className="w-full py-16 flex justify-center items-center">
      
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-10 px-6 bg-gray-50 rounded-2xl py-20 px-20">
        
        {/* Image Section */}
        <div className="flex-1 flex justify-center">
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <img
              src="easly-connect.svg"
              alt="ATS Integration"
              className="w-120 h-auto"
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-ivy-presto-headline1 font-bold text-gray-800 mb-4 tracking-tight">
            Easily connect with ATS
          </h1>

          <p className="text-gray-600 text-lg tracking-wider leading-relaxed font-FontABC">
            The AI recruiter integrates seamlessly into your existing workflow,
            learning from your company's open roles and syncing data directly
            to your ATS.
          </p>

         <a href="/book-a-demo" className="w-full sm:w-auto ">
        <button
          className="
            w-full sm:w-auto
            rounded-xl
           bg-black
            tracking-wider
            px-12 py-3
         
            text-base
            
            font-semibold
            text-white
            border border-[#d9d7e0]
            shadow-md
            transition-all duration-300
            hover:shadow-lg
            active:scale-95
            mt-10
          "
        >
          Book a demo
        </button>
      </a>
        </div>

      </div>

    </div>
  );
};

export default ATS;