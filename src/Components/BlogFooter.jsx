import React from "react";
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";

const BlogFooter = () => {
  return (
    <div className="w-full ">
      
      {/* TOP FOOTER */}
      <div className="bg-gray-100 h-96 px-6 md:px-16 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          
          {/* LEFT SECTION */}
          <div>
            {/* <h2 className="text-2xl font-bold mb-6">Sourcebae</h2> */}
            <img className="mb-20 h-15" src="/Sourcebae-logo.png" alt="" />

            <h3 className="font-semibold mb-2">Address</h3>
            <p className="text-gray-600 text-sm mb-4">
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
            <h3 className="font-semibold mb-6">Engineering Services</h3>
            <ul className="space-y-6 text-gray-600 text-sm">
              <li>LLM Training & Enhancement</li>
              <li>Generative AI</li>
              <li>AI/ML</li>
              <li>Custom Engineering</li>
              <li>All Services</li>
              <li>Technical Professionals & Teams</li>
            </ul>
          </div>

          {/* COLUMN 2 */}
          <div>
            <h3 className="font-semibold mb-6">For Developers</h3>
            <ul className="space-y-6 text-gray-600 text-sm">
              <li>Browse Remote Jobs</li>
              <li>Get Hired</li>
              <li>More For Developers</li>
              <li>Developer Reviews</li>
              <li>Developer Resources</li>
              <li>Tech Interview Questions</li>
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-6 text-gray-600 text-sm">
              <li>Blogs</li>
              <li>Technologies</li>
              <li>More Resources</li>
            </ul>
          </div>

          {/* COLUMN 4 */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-6 text-gray-600 text-sm">
              <li>About Us</li>
              <li>Careers</li>
              <li>Vetting Process</li>
              <li>How it works</li>
            </ul>
          </div>

        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="bg-black text-white px-6 md:px-16 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <p className="text-sm text-center md:text-left">
          ©Sourcebae 2024 | All Rights Reserved
        </p>

        {/* SOCIAL ICONS */}
        <div className="flex gap-4">
          <div className="border border-white p-2 rounded-full hover:bg-white hover:text-black transition">
            <a href="https://www.facebook.com/people/Sourcebae/100083377540810/">
            <FaFacebookF />
            </a>
          </div>
          <div className="border border-white p-2 rounded-full hover:bg-white hover:text-black transition">
           <a href="https://www.linkedin.com/company/sourcebae/?originalSubdomain=in">
            <FaLinkedinIn />
            </a>
          </div>
          <div className="border border-white p-2 rounded-full hover:bg-white hover:text-black transition">
            <a href="https://x.com/sourcebae_com/">
            <FaTwitter />
            </a>
          </div>
          <div className="border border-white p-2 rounded-full hover:bg-white hover:text-black transition">
            <a href="https://www.youtube.com/@sourcebae">
            <FaYoutube />
            </a>
          </div>
          <div className="border border-white p-2 rounded-full hover:bg-white hover:text-black transition">
           
           <a href="https://www.instagram.com/sourcebae/">
            <FaInstagram />
            </a>
          </div>
        </div>

      </div>

    </div>
  );
};

export default BlogFooter;