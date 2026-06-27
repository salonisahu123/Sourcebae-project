import React from "react";
import { RiFacebookFill } from "react-icons/ri";
import { ImLinkedin2 } from "react-icons/im";
import { FaXTwitter } from "react-icons/fa6";
import { AiOutlineYoutube } from "react-icons/ai";
import { IoLogoInstagram } from "react-icons/io5";

const HomeFooter = () => {
  const socialLinks = [
    {
      icon: RiFacebookFill,
      link: "https://www.facebook.com/people/Sourcebae/100083377540810/",
    },
    {
      icon: ImLinkedin2,
      link: "https://www.linkedin.com/company/sourcebae/",
    },
    {
      icon: FaXTwitter,
      link: "https://twitter.com/sourcebae",
    },
    {
      icon: AiOutlineYoutube,
      link: "https://www.youtube.com/@sourcebae",
    },
    {
      icon: IoLogoInstagram,
      link: "https://www.instagram.com/sourcebae/",
    },
  ];

  return (
    <footer className="w-full bg-white">
      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-10">
      {/* Top Section */}
      <div className="py-12 lg:py-14 flex flex-col lg:flex-row gap-10 lg:gap-12">          
          {/* Left Logo & Social */}
          <div className="w-full lg:w-[28%]">
            <img
              className="w-40 sm:w-48 lg:w-56"
              src="/Sourcebae-logo.png"
              alt="Sourcebae"
            />

            <div className="mt-10 sm:mt-12">
              <h1 className="text-lg sm:text-xl font-semibold">
                Follow us
              </h1>

              <div className="flex gap-3 sm:gap-4 mt-4 sm:mt-5">
                {socialLinks.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      text-lg sm:text-xl
                      bg-gray-100 p-2.5 sm:p-3
                      rounded-lg
                      hover:bg-black hover:text-white
                      transition
                    "
                  >
                    <item.icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Links */}
        <div className="w-full lg:w-[72%] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">            
            <div className="leading-8 sm:leading-9">
              <h1 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
                Talent
              </h1>
              <a className="block text-base sm:text-lg text-gray-700 hover:text-black mb-4" href="#">
                Browse remote jobs
              </a>
              <a className="block text-base sm:text-lg text-gray-700 hover:text-black" href="#">
                Get hired
              </a>
            </div>

            <div className="leading-8 sm:leading-9">
              <h1 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
                Resources
              </h1>
              <a className="block text-base sm:text-lg text-gray-700 hover:text-black" href="#">
                Blog
              </a>
            </div>

            <div>
              <h1 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
                Solutions
              </h1>
              <a className="block text-base sm:text-lg text-gray-700 hover:text-black mb-4" href="#">
                Technology Hiring
              </a>
              <a className="block text-base sm:text-lg text-gray-700 hover:text-black mb-4" href="#">
                Advisory & Consulting
              </a>
              <a className="block text-base sm:text-lg text-gray-700 hover:text-black mb-4" href="#">
                Recruitment Process Outsourcing
              </a>
              <a className="block text-base sm:text-lg text-gray-700 hover:text-black mb-4" href="#">
                Managed Service Provider
              </a>
              <a className="block text-base sm:text-lg text-gray-700 hover:text-black" href="#">
                Global Capability Center
              </a>
            </div>

            <div className="leading-8 sm:leading-9">
              <h1 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
                Company
              </h1>
              <a className="block text-base sm:text-lg text-gray-700 hover:text-black mb-4" href="#">
                About us
              </a>
              <a className="block text-base sm:text-lg text-gray-700 hover:text-black" href="#">
                Contact us
              </a>
            </div>
          </div>
        </div>
      </div>

     {/* Bottom Section */}
<div className="border-t-2 border-gray-200 mt-12 w-full py-6 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 text-black">
<div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">      
    <p className="text-xl" >© 2025 Sourcebae. All rights reserved.</p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 mt-3 md:mt-0 text-sm sm:text-base lg:text-lg text-center">
          <a href="/terms-and-condition">
          <p className="cursor-pointer hover:text-black text-sm sm:text-base lg:text-lg text-center md:text-left">Terms & conditions</p>
          </a>
          <a href="/privacy-policy">

          <p className="cursor-pointer hover:text-black text-sm sm:text-base lg:text-lg text-center md:text-left">Privacy policy</p>
          </a>
        </div>
        </div>
      </div>
    </footer>
  );
};

export default HomeFooter;
