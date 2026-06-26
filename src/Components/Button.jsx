import React from "react";

const Button = ({
  children, className = "",href = "/access-of-top-developers", ...props }) => {
  return (
    <a href={href} className="flex justify-center">
      <button
        {...props}
        className={`
          py-3 px-7 text-base sm:text-xl
          bg-gradient-to-r from-pink-400 to-purple-600
          text-white rounded-lg
          transition-transform duration-200
          hover:scale-105
          ${className}
        `}
      >
        {children}
      </button>
    </a>
  );
};

export default Button;
