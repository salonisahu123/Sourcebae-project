


import React, { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const productsRef = useRef(null);
  const resourcesRef = useRef(null);
  const talentRef = useRef(null);
  const mobileRef = useRef(null);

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
        productsRef.current &&
        resourcesRef.current &&
        talentRef.current &&
        mobileRef.current &&
        !productsRef.current.contains(e.target) &&
        !resourcesRef.current.contains(e.target) &&
        !talentRef.current.contains(e.target) &&
        !mobileRef.current.contains(e.target)
      ) {
        closeAll();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="w-full border-b border-gray-200 ">
      <div className="w-full px-96 py-6 flex items-center justify-between ">
        
        {/* Logo */}
        <NavLink to="/" onClick={closeAll}>
          <img
            src="/Sourcebae-logo.png"
            alt="Sourcebae Logo"
            className="h-10 md:h-15"
          />
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-[19px] font-medium text-gray-900">
          
          {/* Products */}
          <div className="relative" ref={productsRef}>
            <button
              onClick={() => toggleMenu("products")}
              className="flex items-center gap-1 hover:text-purple-600"
            >
              Products <ChevronDown size={16} />
            </button>

            {openMenu === "products" && (
              <div className="absolute top-12 left-0 bg-white shadow-lg rounded-b-xl w-64 p-2 z-50 border-t-2 [border-image:linear-gradient(to_right,#E07FC3,#C45ED1,#a855f7)_1]">
                <NavLink
                  to="/humans.ai"
                  onClick={closeAll}
                  className="block px-4 py-2 rounded hover:bg-gray-100 hover:text-purple-600"
                >
                  Humans by Sourcebae
                </NavLink>
              </div>
            )}
          </div>

          <NavLink to="/why-sourcebae" className="hover:text-purple-600">
            Why Sourcebae
          </NavLink>

          {/* Resources */}
          <div className="relative" ref={resourcesRef}>
            <button
              onClick={() => toggleMenu("resources")}
              className="flex items-center gap-1 hover:text-purple-600"
            >
              Resources <ChevronDown size={16} />
            </button>

            {openMenu === "resources" && (
              <div className="absolute top-12 left-0 bg-white shadow-lg rounded-xl w-48 p-2 z-50">
                <NavLink
                  to="/blogs"
                  onClick={closeAll}
                  className="block px-4 py-2 hover:bg-gray-100 rounded"
                >
                  Blog
                </NavLink>
                <NavLink
                  to="/newsletter"
                  onClick={closeAll}
                  className="block px-4 py-2 hover:bg-gray-100 rounded"
                >
                  Newsletter
                </NavLink>
              </div>
            )}
          </div>

          {/* ✅Talent */}
          <div className="relative" ref={talentRef}>
            <button
              onClick={() => toggleMenu("talent")}
              className="flex items-center gap-1 hover:text-purple-600"
            >
              Talent <ChevronDown size={16} />
            </button>

            {openMenu === "talent" && (
              <div className="absolute top-12 left-0 bg-white shadow-lg rounded-xl w-56 p-2 z-50">
                <NavLink
                  to="/dashboard/jobs"
                  onClick={closeAll}
                  className="block px-4 py-2 hover:bg-gray-100 rounded"
                >
                  Browse remote jobs
                </NavLink>
                <NavLink
                  to="/register"
                  onClick={closeAll}
                  className="block px-4 py-2 hover:bg-gray-100 rounded"
                >
                  Get hired
                </NavLink>
              </div>
            )}
          </div>

        </nav>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center text-lg gap-5">
          <NavLink to="/login">Login</NavLink>
          <NavLink
            to="/explore-expert-talent"
            className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800"
          >
            Hire Talent
          </NavLink>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          ref={mobileRef}
          className="md:hidden bg-white border-t px-4 py-4 space-y-4"
        >
          <button
            onClick={() => toggleMenu("products")}
            className="flex items-center justify-between w-full text-lg"
          >
            Products <ChevronDown size={18} />
          </button>

          {openMenu === "products" && (
            <NavLink
              to="/humans-ai"
              onClick={closeAll}
              className="block pl-4 py-2 text-gray-700"
            >
              Humans by Sourcebae
            </NavLink>
          )}

          <NavLink to="/why-sourcebae" onClick={closeAll} className="block text-lg">
            Why Sourcebae
          </NavLink>

          <button
            onClick={() => toggleMenu("resources")}
            className="flex items-center justify-between w-full text-lg"
          >
            Resources <ChevronDown size={18} />
          </button>

          {openMenu === "resources" && (
            <>
              <NavLink to="/blogs" onClick={closeAll} className="block pl-4 py-2">
                Blogs
              </NavLink>
              <NavLink to="/newsletter" onClick={closeAll} className="block pl-4 py-2">
                Newsletter
              </NavLink>
            </>
          )}

          <NavLink to="/login" onClick={closeAll} className="block text-lg">
            Login
          </NavLink>

          <NavLink
            to="/hire-talent"
            onClick={closeAll}
            className="block text-center bg-black text-white py-2 rounded-full"
          >
            Hire Talent
          </NavLink>
        </div>
      )}
    </header>
  );
};

export default Navbar;  