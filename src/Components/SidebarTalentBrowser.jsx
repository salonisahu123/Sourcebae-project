import React, { useState } from "react";
import { Search, Home, Folder, User, LogOut } from "lucide-react";
import NavbarTopTalent from "./NavbaarTopTalent";
import JobListTalent from "./JobListTalent";
import { NavLink } from "react-router";

const SidebarTalentBrowser = () => {
  const [active, setActive] = useState("explore");
  const [showAuthModal, setShowAuthModal] = useState(false);

  const openAuthModal = (section) => {
    setActive(section);
    setShowAuthModal(true);
  };

  return (
    <div className="w-full flex">

      {/* Sidebar */}
      <aside className="w-80 h-screen bg-[#FBFBFD] border-r border-[#DCDEEE] hidden lg:flex flex-col py-8 px-5 overflow-y-auto sticky top-0">
<NavLink to="/">
        <img

          src="https://amzn-sourcebae-prod.s3.amazonaws.com/production/assets/image/png/1733837017023-Sourcebae-logo.png"
          alt="logo"
          className="px-5 mb-8"
        />
</NavLink>
        <div className="flex-1">

          {/* Explore */}
          <div
            onClick={() => setActive("explore")}
            className={`flex items-center mb-3 p-3 rounded-lg cursor-pointer ${
              active === "explore" ? "bg-[#E6E8F0]" : "hover:bg-[#E6E8F0]"
            }`}
          >
            <Search size={20} className="mr-2.5" />
            <span className="text-sm">Explore Jobs</span>
          </div>

          {/* Protected routes → modal */}
          <div onClick={() => openAuthModal("applications")}
            className={`flex items-center mb-3 p-3 rounded-lg cursor-pointer ${
              active === "applications" ? "bg-[#E6E8F0]" : "hover:bg-[#E6E8F0]"
            }`}>
            <Home size={20} className="mr-2.5" />
            <span className="text-sm">My Applications</span>
          </div>

          <div onClick={() => openAuthModal("projects")}
            className={`flex items-center mb-3 p-3 rounded-lg cursor-pointer ${
              active === "projects" ? "bg-[#E6E8F0]" : "hover:bg-[#E6E8F0]"
            }`}>
            <Folder size={20} className="mr-2.5" />
            <span className="text-sm">My Projects</span>
          </div>

          <div onClick={() => openAuthModal("profile")}
            className={`flex items-center mb-3 p-3 rounded-lg cursor-pointer ${
              active === "profile" ? "bg-[#E6E8F0]" : "hover:bg-[#E6E8F0]"
            }`}>
            <User size={20} className="mr-2.5" />
            <span className="text-sm">My Profile</span>
          </div>

        </div>

        {/* Login */}
        <button
          onClick={() => setShowAuthModal(true)}
          className="flex items-center gap-2.5 p-3 rounded-lg hover:bg-[#E6E8F0]"
        >
          <LogOut size={20} />
          Login
        </button>

      </aside>

      {/* Main */}
      <div className="flex-1 h-screen overflow-y-auto">
        <NavbarTopTalent />
        <JobListTalent />
      </div>

      {/* AUTH MODAL */}
      {showAuthModal && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setShowAuthModal(false)}
        >

          <div
            className="bg-white w-[400px] rounded-2xl shadow-xl p-6 relative text-center"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close */}
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black"
            >
              ✕
            </button>

            <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-purple-100">
              <span className="text-purple-600 text-xl">🔒</span>
            </div>

            <h2 className="text-xl font-semibold mb-2">
              Sign in to continue
            </h2>

            <p className="text-gray-500 text-sm mb-6">
              Create a free account or log in to access this section.
            </p>

            <button className="w-full bg-[#140A2A] text-white py-3 rounded-lg mb-3 hover:opacity-90">
              Log in
            </button>

            <button className="w-full border border-gray-300 py-3 rounded-lg hover:bg-gray-100">
              Sign up
            </button>

          </div>

        </div>
      )}

    </div>
  );
};

export default SidebarTalentBrowser;