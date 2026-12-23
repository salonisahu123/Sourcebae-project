import React from "react";
import { FaInstagramSquare } from "react-icons/fa";
import { ImLinkedin } from "react-icons/im";

const HomansAIFooter = () => {
  return (
    <footer className="w-full pt-12 sm:pt-16 bg-[url('/ara.webp')] bg-cover bg-center bg-no-repeat border-t border-purple-100">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 items-center px-6">

        {/* Left Image */}
        <div className="flex justify-center md:justify-start sm:col-span-2 md:col-span-1">
          <img
            src="/footerimage.webp"
            alt="Saira AI Recruiter"
            className="h-64 sm:h-80 lg:h-[360px] w-auto object-contain"
          />
        </div>

        {/* Logo + Social */}
        <div>
          <img src="/projectPH.png" alt="Homans Logo" className="h-10" />

          <p className="text-gray-500 mt-2 text-sm">
            Hire Saira - AI recruiter
          </p>

          <div className="flex gap-4 mt-4 text-2xl">
            <a
              href="https://www.instagram.com/homans.ai"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagramSquare className="cursor-pointer hover:text-purple-600 transition" />
            </a>

            <a
              href="https://www.linkedin.com/company/homans-ai/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <ImLinkedin className="cursor-pointer hover:text-blue-600 transition" />
            </a>
          </div>
        </div>

        {/* Products */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900">Products</h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <a href="/product/saira" className="hover:text-purple-700 transition">
                Saira AI recruiter
              </a>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900">Resources</h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <a href="/blog" className="hover:text-purple-700 transition">
                Blogs
              </a>
            </li>
            <li>
              <a href="/glossary" className="hover:text-purple-700 transition">
                Glossary
              </a>
            </li>
            <li>
              <a href="/watch-demo" className="hover:text-purple-700 transition">
                Watch a demo
              </a>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900">Company</h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <a href="/about-us" className="hover:text-purple-700 transition">
                About us
              </a>
            </li>
            <li>
              <a href="/partnership" className="hover:text-purple-700 transition">
                Partnership
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 mt-12 py-6 px-6 flex flex-col md:flex-row justify-between items-center text-gray-800 max-w-7xl mx-auto gap-4">
        <p className="text-base sm:text-lg">© 2025 Homans. All rights reserved.</p>

        <div className="flex gap-6 text-sm sm:text-base">
          <a href="/terms-and-condition" className="hover:text-purple-700 transition">
            Terms &amp; conditions
          </a>
          <a href="/human.ai/privacy-policy" className="hover:text-purple-700 transition">
            Privacy policy
          </a>
        </div>
      </div>

    </footer>
  );
};

export default HomansAIFooter;