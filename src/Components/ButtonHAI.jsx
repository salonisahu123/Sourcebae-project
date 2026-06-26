import React from "react";
import { BiSolidMagicWand } from "react-icons/bi";

const ButtonHAI = ({ className = "" }) => {
  return (
    <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:gap-5 items-center">
      
      {/* Book a demo */}
      <a href="/book-a-demo" className="w-full sm:w-auto">
        <button
          className={`
            w-full sm:w-auto
            rounded-xl
            tracking-tight
            px-6 py-3
            sm:px-8 sm:py-3
            md:px-11 md:py-4
            text-base
            sm:text-lg
            md:text-xl
            font-semibold
            border border-[#d9d7e0]
            shadow-md
            transition-all duration-300
            hover:shadow-lg
            active:scale-95
            ${className}
          `}
        >
          Book a demo
        </button>
      </a>

      {/* Start free */}
      <a href="/book-a-demo" className="w-full sm:w-auto">
        <button
          className={`
            w-full sm:w-auto
            rounded-xl
            px-6 py-3
            sm:px-8 sm:py-3
            md:px-11 md:py-4
            text-base
            sm:text-lg
            md:text-xl
            font-semibold
            flex items-center justify-center gap-2
            border border-[#d9d7e0]
            shadow-md
            transition-all duration-300
            hover:shadow-lg
            active:scale-95
            ${className}
          `}
        >
          <BiSolidMagicWand className="h-5 w-5 sm:h-6 sm:w-6 -rotate-90" />
          Start free
        </button>
      </a>
    </div>
  );
};

export default ButtonHAI;