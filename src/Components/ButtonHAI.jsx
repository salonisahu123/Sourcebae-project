import React from "react";
import { BiSolidMagicWand } from "react-icons/bi";

const ButtonHAI = ({ className = "", wrapperClassName = "", compact = false }) => {
  const sizeClasses = compact
    ? "px-4 py-2 text-sm xl:px-5 xl:py-2.5 xl:text-base"
    : "px-6 py-3 sm:px-8 sm:py-3 md:px-10 md:py-3.5 text-base sm:text-lg md:text-xl";

  return (
    <div className={`flex flex-col sm:flex-row items-center gap-3 ${compact ? "" : "sm:gap-5"} ${wrapperClassName}`}>
      
      {/* Book a demo */}
      <a href="/book-a-demo" className="w-full sm:w-auto">
        <button
          className={`
            w-full sm:w-auto
            rounded-xl
            tracking-tight
            whitespace-nowrap
            ${sizeClasses}
            font-semibold
            border border-[#d9d7e0]
            shadow-sm
            transition-all duration-300
            hover:shadow-md
            active:scale-95
            ${className || "bg-white text-gray-900 hover:bg-gray-50"}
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
            whitespace-nowrap
            ${sizeClasses}
            font-semibold
            flex items-center justify-center gap-2
            border
            shadow-sm
            transition-all duration-300
            hover:shadow-md
            active:scale-95
            ${className ? `${className} border-[#d9d7e0]` : "bg-[#744BFF] text-white border-[#744BFF] hover:bg-[#5f38e6]"}
          `}
        >
          <BiSolidMagicWand className={`${compact ? "h-4 w-4" : "h-5 w-5 sm:h-6 sm:w-6"} -rotate-90`} />
          Start free
        </button>
      </a>
    </div>
  );
};

export default ButtonHAI;