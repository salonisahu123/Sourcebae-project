import React, { useState, useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import ButtonHAI from "./ButtonHAI";
import { Menu, X, ChevronDown } from "lucide-react";

const NavbaarPH = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const mobileRef = useRef(null);
  const resourcesRef = useRef(null);

  const toggleMenu = (menu) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        mobileRef.current &&
        !mobileRef.current.contains(e.target) &&
        resourcesRef.current &&
        !resourcesRef.current.contains(e.target)
      ) {
        closeAll();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-white shadow sticky top-0 z-50">
<div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-4 flex items-center justify-between">        
        {/* Logo */}
        <NavLink to="/" onClick={closeAll}>
          <img
            className="h-8 sm:h-10 md:h-12 w-auto cursor-pointer"
            src="/projectPH.png"
            alt="logo"
          />
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-base lg:text-[17px] font-medium text-gray-800">

          <NavLink to="/humans.ai" className="hover:text-purple-600">
            Home
          </NavLink>

          <NavLink to="/product/saira" className="hover:text-purple-600">
            Saira
          </NavLink>

          <NavLink to="/pricing" className="hover:text-purple-600">
            Pricing
          </NavLink>

          <NavLink to="/partnership" className="hover:text-purple-600">
            Partner
          </NavLink>

          {/* Resources Dropdown */}
          <div className="relative" ref={resourcesRef}>
            <button
              onClick={() => toggleMenu("resources")}
              className="flex items-center gap-1 hover:text-purple-600"
            >
              Resources
              <ChevronDown
                size={16}
                className={`transition-transform ${
                  openMenu === "resources" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMenu === "resources" && (
              <div className="absolute top-10 left-0 w-48 bg-white shadow-lg rounded-xl border p-2 z-50" >
                
                <NavLink
                  to="/watch-demo"
                  onClick={closeAll}
                  className="block px-3 py-2 rounded hover:bg-[#FBF8FF] hover:text-[#744CFF]"
                >
                  Watch a demo
                </NavLink>

                <NavLink
                  to="/blog"
                  onClick={closeAll}
                  className="block px-3 py-2 rounded hover:bg-[#FBF8FF] hover:text-[#744CFF]"
                >
                  Blogs
                </NavLink>

                <NavLink
                  to="/glossary"
                  onClick={closeAll}
                  className="block px-3 py-2 rounded hover:bg-[#FBF8FF] hover:text-[#744CFF]"
                >
                  Glossary
                </NavLink>

              </div>
            )}
          </div>
        </nav>

        {/* Button */}
        <div className="hidden lg:block">
          <ButtonHAI compact />
        </div>

        {/* Mobile Button */}
        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          ref={mobileRef}
          className="lg:hidden bg-white border-t shadow-lg px-5 py-5 flex flex-col gap-4"        >
          <NavLink to="/humans.ai" onClick={closeAll} className="text-base hover:text-purple-600 transition">
            Home
          </NavLink>

          <NavLink to="/product/saira" onClick={closeAll} className="text-base hover:text-purple-600 transition">
            Saira
          </NavLink>

          <NavLink to="/pricing" onClick={closeAll} className="text-base hover:text-purple-600 transition">
            Pricing
          </NavLink>

          <NavLink to="/partnership" onClick={closeAll} className="text-base hover:text-purple-600 transition">
            Partner
          </NavLink>

          {/* Mobile Resources */}
          <button
            onClick={() => toggleMenu("resources")}
            className="flex justify-between items-center text-base hover:text-purple-600 transition"          >
            Resources
            <ChevronDown
              size={18}
              className={`transition-transform ${
                openMenu === "resources" ? "rotate-180" : ""
              }`}
            />
          </button>

          {openMenu === "resources" && (
            <div className="pl-4 flex flex-col gap-2">
              <NavLink to="/watch-demo" onClick={closeAll}>
                Watch a demo
              </NavLink>
              <NavLink to="/blog" onClick={closeAll}>
                Blogs
              </NavLink>
              <NavLink to="/glossary" onClick={closeAll}>
                Glossary
              </NavLink>
            </div>
          )}

          <div className="pt-2">
            <ButtonHAI compact wrapperClassName="w-full" />
          </div>
        </div>
      )}
    </header>
  );
};

export default NavbaarPH;