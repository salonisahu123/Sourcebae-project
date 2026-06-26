import React from "react";
import { FaInstagramSquare } from "react-icons/fa";
import { ImLinkedin } from "react-icons/im";

const HomansAIFooter = () => {
  return (
    <footer className="w-full pt-16 bg-[url('/ara.webp')] ">

      {/* Top Section */}
      <div className="max-w-7xl  mx-auto grid grid-cols-1 md:grid-cols-5 gap-10 items-center px-6">

        {/* Left Image */}
        <div className="flex justify-center md:justify-start">
          <img
            src="/footerimage.webp"
            alt="footer"
            className="h-[420px] w-auto object-contain"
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
            >
              <FaInstagramSquare className="cursor-pointer hover:text-purple-600" />
            </a>

            <a
              href="https://www.linkedin.com/company/homans-ai/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ImLinkedin className="cursor-pointer hover:text-blue-600" />
            </a>
          </div>
        </div>

        {/* Products */}
        <div>
          <h3 className="font-semibold mb-3">Products</h3>
          <ul className="space-y-2 text-gray-600">
            <li>Saira AI recruiter</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold mb-3">Resources</h3>
          <ul className="space-y-2 text-gray-600">
            <li>Blogs</li>
            <li>Glossary</li>
            <li>Case studies</li>
            <li>Watch a demo</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold mb-3">Company</h3>
          <ul className="space-y-2 text-gray-600">
            <li>About us</li>
            <li>Partnership</li>
          </ul>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t mt-12 py-6 px-6 flex flex-col md:flex-row justify-between items-center text-black  max-w-7xl mx-auto">
        <p className="text-lg " >© 2025 Homans. All rights reserved.</p>

        <div className="flex gap-6 mt-3 md:mt-0">
          <a href="/terms-and-condition">
          <p className="cursor-pointer hover:text-black">Terms & conditions</p>
          </a>
          <a href="./human.ai/privacy-policy">
          <p className="cursor-pointer hover:text-black">Privacy policy</p>
          </a>
        </div>
      </div>

    </footer>
  );
};

export default HomansAIFooter;