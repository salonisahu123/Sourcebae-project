import React from "react";

const NavbarBlog = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-full mx-auto flex items-center justify-between px-30 py-6">
        
        {/* Logo */}
        <div>
          <a href="https://sourcebae.com/blog/">
            <img
              src="https://sourcebae.com/blog/wp-content/uploads/2024/12/Group-482773.png"
              alt="Logo"
              className="h-12 sm:h-15 w-auto"
            />
          </a>
        </div>

        {/* Button */}
        <div>
          <a
            href="https://calendly.com/achint-sq8/call-with-sourcebae"
            className="bg-black text-white px-6 py-4 rounded-md text-sm sm:text-base hover:bg-blue-700 transition duration-300"
          >
            Book a Demo
          </a>
        </div>

      </div>
    </header>
  );
};

export default NavbarBlog;