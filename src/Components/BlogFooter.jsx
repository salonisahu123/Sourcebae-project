import React from "react";
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";

const BlogFooter = () => {
  return (
    <footer className="w-full">

      {/* TOP FOOTER */}
      <div className="bg-gray-100 px-6 md:px-10 lg:px-16 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">

          {/* LEFT SECTION */}
          <div>
            <img
              className="mb-6 h-10 md:h-12 w-auto"
              src="/Sourcebae-logo.png"
              alt="Sourcebae Logo"
            />

            <h3 className="font-semibold mb-2">Address</h3>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              Plot No. 108 Dhanare Complex, Part II Vijay Nagar,
              Indore Madhya Pradesh 452010
            </p>

            <h3 className="font-semibold mb-2">Contact</h3>
            <p className="text-gray-600 text-sm">
              connect@sourcebae.com
            </p>
          </div>

          {/* COLUMN 1 */}
          <div>
            <h3 className="font-semibold mb-4">Engineering Services</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li className="hover:text-black cursor-pointer">LLM Training & Enhancement</li>
              <li className="hover:text-black cursor-pointer">Generative AI</li>
              <li className="hover:text-black cursor-pointer">AI/ML</li>
              <li className="hover:text-black cursor-pointer">Custom Engineering</li>
              <li className="hover:text-black cursor-pointer">All Services</li>
              <li className="hover:text-black cursor-pointer">Technical Professionals & Teams</li>
            </ul>
          </div>

          {/* COLUMN 2 */}
          <div>
            <h3 className="font-semibold mb-4">For Developers</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li className="hover:text-black cursor-pointer">Browse Remote Jobs</li>
              <li className="hover:text-black cursor-pointer">Get Hired</li>
              <li className="hover:text-black cursor-pointer">Developer Reviews</li>
              <li className="hover:text-black cursor-pointer">Developer Resources</li>
              <li className="hover:text-black cursor-pointer">Tech Interview Questions</li>
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li className="hover:text-black cursor-pointer">Blogs</li>
              <li className="hover:text-black cursor-pointer">Technologies</li>
              <li className="hover:text-black cursor-pointer">Resources</li>
            </ul>
          </div>

          {/* COLUMN 4 */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li className="hover:text-black cursor-pointer">About Us</li>
              <li className="hover:text-black cursor-pointer">Careers</li>
              <li className="hover:text-black cursor-pointer">Vetting Process</li>
              <li className="hover:text-black cursor-pointer">How it works</li>
            </ul>
          </div>

        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="bg-black text-white px-6 md:px-10 lg:px-16 py-5 flex flex-col md:flex-row justify-between items-center gap-4">

        <p className="text-sm text-center md:text-left">
          © Sourcebae 2024 | All Rights Reserved
        </p>

        {/* SOCIAL ICONS */}
        <div className="flex gap-3">

          {[
            { icon: <FaFacebookF />, link: "https://www.facebook.com/people/Sourcebae/100083377540810/" },
            { icon: <FaLinkedinIn />, link: "https://www.linkedin.com/company/sourcebae/?originalSubdomain=in" },
            { icon: <FaTwitter />, link: "https://x.com/sourcebae_com/" },
            { icon: <FaYoutube />, link: "https://www.youtube.com/@sourcebae" },
            { icon: <FaInstagram />, link: "https://www.instagram.com/sourcebae/" }
          ].map((item, i) => (
            <a
              key={i}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="border border-white p-2 rounded-full hover:bg-white hover:text-black transition"
            >
              {item.icon}
            </a>
          ))}

        </div>

      </div>

    </footer>
  );
};

export default BlogFooter;