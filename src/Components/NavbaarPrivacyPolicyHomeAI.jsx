
import React, { useState, useRef, useEffect } from "react";
import { NavLink } from "react-router";
import ButtonHAI from "./ButtonHAI";
import { Menu, X } from "lucide-react";

const  NavbaarPrivacyPolicyHomeAI= () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileRef = useRef(null);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (mobileRef.current && !mobileRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { name: "Home", to: "/humans.ai" },
    { name: "Saira", to: "/product/saira" },
    { name: "Pricing", to: "/pricing" },
    { name: "Partner", to: "/partnership" },
    { name: "Resources", to: "/humans.ai" },
  ];

  return (
    <header className="w-full bg-white ">
      <div className="w-full mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
            <a href="/humans.ai">
          <img
            className="h-10 md:h-12 cursor-pointer"
            src="/projectPH.png"
            alt="logo"
          />
          </a>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-[17px] font-medium text-gray-800">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              className={({ isActive }) =>
                `hover:text-purple-600 transition ${
                  isActive ? "text-purple-600" : ""
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Button on Desktop */}
        <div className="hidden md:block">
          <ButtonHAI compact />
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          ref={mobileRef}
          className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              className={({ isActive }) =>
                `block text-gray-800 text-lg hover:text-purple-600 ${
                  isActive ? "text-purple-600" : ""
                }`
              }
              onClick={() => setMobileOpen(false)} // Close menu on click
            >
              {link.name}
            </NavLink>
          ))}
          <div className="pt-2">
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
                       bg-white
                       text-blue-400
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
                       text-white
                       bg-blue-600
                     `}
                   >
                     <BiSolidMagicWand className="h-5 w-5 sm:h-6 sm:w-6 -rotate-90" />
                     Start free
                   </button>
                 </a>
               </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default  NavbaarPrivacyPolicyHomeAI
