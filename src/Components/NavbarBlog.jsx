import React from "react";

const NavbarBlog = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 lg:px-16 py-4 md:py-5">

        {/* Logo */}
        <div className="flex items-center">
          <a href="/why-sourcebae">
            <img
              src="https://sourcebae.com/blog/wp-content/uploads/2024/12/Group-482773.png"
              alt="Logo"
              className="h-10 sm:h-12 md:h-14 w-auto"
            />
          </a>
        </div>

        {/* Button */}
        <div>
          <a
            href="https://calendly.com/achint-sq8/call-with-sourcebae"
            className="bg-black text-white px-4 sm:px-5 md:px-6 py-2 md:py-3 rounded-md text-xs sm:text-sm md:text-base hover:bg-blue-700 transition duration-300"
          >
            Book a Demo
          </a>
        </div>

      </div>
    </header>
  );
};

export default NavbarBlog;