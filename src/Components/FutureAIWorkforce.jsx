import React from "react";
import ButtonHAI from "./ButtonHAI";

const FutureAIWorkforce = () => {
  return (
    <div className="w-full flex justify-center py-16">
      
      <div className="w-[70%] h-80 bg-[url('/cta-bg-book-demo.9cfba5a9.png')] bg-cover bg-center rounded-3xl flex items-center justify-center">
        
        <div className="text-center text-white">
          
          <h1 className="text-4xl md:text-5xl font-semibold">
            The Future of the AI Workforce
          </h1>

          <p className="mt-4 text-lg text-gray-200">
            Recruitment is just the beginning.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 justify-center mt-8">
            
         <ButtonHAI className="bg-black text-white"/>
          </div>

        </div>

      </div>

    </div>
  );
};

export default FutureAIWorkforce;