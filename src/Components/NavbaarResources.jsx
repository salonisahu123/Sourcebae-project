import React, { useState, useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X,} from "lucide-react";

const NavbaarResources = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const mobileRef = useRef(null);
  const resourcesRef = useRef(null);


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
    <header className="w-full bg-white shadow">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <NavLink to="/" onClick={closeAll}>
          <img
            className="h-10 md:h-12 cursor-pointer"
            src="/projectPH.png"
            alt="logo"
          />
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-[17px] font-medium text-gray-800">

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

          {/* Resources watch-demo */}
         <NavLink to="/watch-demo" className="hover:text-purple-600">
            Watch Demo
          </NavLink>
        </nav>

        {/* Button */}
        <div className="hidden md:block">
                {/* Book a demo */}
      <a href="/book-a-demo" className="w-full sm:w-auto">
        <button
          className={`
            w-full sm:w-auto
            rounded-xl
            tracking-tight
            px-6 py-2
            
            text-base
            sm:text-lg
            md:text-xl
            font-semibold
            border border-[#d9d7e0]
            shadow-md
            transition-all duration-300
            hover:shadow-lg
            active:scale-95
            text-white
            bg-blue-600
          
          `}
        >
          Book a demo
        </button>
      </a>
        </div>

        {/* Mobile Button */}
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
          <NavLink to="/humans.ai" onClick={closeAll}>
            Home
          </NavLink>

          <NavLink to="/product/saira" onClick={closeAll}>
            Saira
          </NavLink>

          <NavLink to="/pricing" onClick={closeAll}>
            Pricing
          </NavLink>

          <NavLink to="/partnership" onClick={closeAll}>
            Partner
          </NavLink>

          {/* Mobile Resources */}
          <NavLink to="/watch-demo" onClick={closeAll}>
            Watch Demo
          </NavLink>
          


          <div className="pt-2">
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
           text-white
            bg-blue-600
          `}
        >
          Book a demo
        </button>
      </a>

          </div>
        </div>
      )}
    </header>
  );
};

export default NavbaarResources;