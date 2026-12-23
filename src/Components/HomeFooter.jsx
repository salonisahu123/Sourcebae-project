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
    <footer className="w-full bg-white font-Fontfamily">
      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12 lg:py-14">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-12">
          {/* Left Logo & Social */}
          <div className="w-full lg:w-[24%]">
            <a href="/" className="inline-block">
              <img
                className="h-9 sm:h-11 w-auto"
                src="/Sourcebae-logo.png"
                alt="Sourcebae"
              />
            </a>

            <div className="mt-7 sm:mt-8">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900">
                Follow us
              </h2>

              <div className="flex flex-wrap gap-3 mt-4">
                {socialLinks.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Sourcebae social link"
                    className="
                      w-10 h-10
                      flex items-center justify-center
                      text-lg
                      bg-gray-100 text-gray-800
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
          <div className="w-full lg:w-[76%] grid grid-cols-2 md:grid-cols-[1fr_0.8fr_1.9fr_0.8fr] gap-8 lg:gap-6">
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
                Talent
              </h2>
              <ul className="space-y-3 text-[15px] sm:text-base text-gray-600">
                <li>
                  <a className="hover:text-black transition" href="/dashboard/jobs">
                    Browse remote jobs
                  </a>
                </li>
                <li>
                  <a className="hover:text-black transition" href="/developer/register">
                    Get hired
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
                Resources
              </h2>
              <ul className="space-y-3 text-[15px] sm:text-base text-gray-600">
                <li>
                  <a className="hover:text-black transition" href="/blogs">
                    Blog
                  </a>
                </li>
                <li>
                  <a className="hover:text-black transition" href="/newsletter">
                    Newsletter
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
                Solutions
              </h2>
              <ul className="space-y-3 text-[15px] sm:text-base text-gray-600">
                <li>
                  <a className="hover:text-black transition md:whitespace-nowrap" href="/access-of-top-developers">
                    Technology Hiring
                  </a>
                </li>
                <li>
                  <a className="hover:text-black transition md:whitespace-nowrap" href="/access-of-top-developers">
                    Advisory &amp; Consulting
                  </a>
                </li>
                <li>
                  <a className="hover:text-black transition md:whitespace-nowrap" href="/access-of-top-developers">
                    Recruitment Process Outsourcing
                  </a>
                </li>
                <li>
                  <a className="hover:text-black transition md:whitespace-nowrap" href="/access-of-top-developers">
                    Managed Service Provider
                  </a>
                </li>
                <li>
                  <a className="hover:text-black transition md:whitespace-nowrap" href="/access-of-top-developers">
                    Global Capability Center
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
                Company
              </h2>
              <ul className="space-y-3 text-[15px] sm:text-base text-gray-600">
                <li>
                  <a className="hover:text-black transition" href="/about-us">
                    About us
                  </a>
                </li>
                <li>
                  <a className="hover:text-black transition" href="/access-of-top-developers">
                    Contact us
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm sm:text-base text-gray-600">
          <p>© 2025 Sourcebae. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a href="/terms-and-conditions" className="hover:text-black transition">
              Terms &amp; conditions
            </a>
            <a href="/privacy-policy" className="hover:text-black transition">
              Privacy policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default HomeFooter;
