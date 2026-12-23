import React from "react";
import { Menu } from "lucide-react";

const NavbarTopTalent = ({ onMenuClick }) => {
  return (
    <div className="w-full flex justify-between items-center h-[64px] border-b border-[#E7E6EA] px-4 md:px-6 lg:px-12">
      
      {/* Left Title (Desktop) */}
      <div className="hidden lg:flex font-semibold text-lg text-[#120A2C]">
        Explore Jobs
      </div>

      {/* Logo (Mobile) */}
      <div className="flex lg:hidden">
        <img
          src="https://amzn-sourcebae-prod.s3.amazonaws.com/production/assets/image/png/1733837017023-Sourcebae-logo.png"
          alt="logo"
          className="h-8"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        
        {/* Login Button (Desktop) */}
        <a href="/login">
        <button className="hidden lg:flex h-9 px-5 rounded-lg bg-[#120A2C] text-white text-sm font-semibold items-center hover:bg-[#1e1245] transition">
          Login
        </button>
        </a>

        {/* Mobile Section */}
        <div className="flex lg:hidden items-center gap-3">
          
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-semibold">
            U
          </div>

          {/* Menu Button */}
          <button type="button" aria-label="Open menu" onClick={onMenuClick}>
            <Menu size={22} />
          </button>

        </div>
      </div>

    </div>
  );
};

export default NavbarTopTalent;