import React from "react";

const MissionSection = () => {
  return (
    <div className="py-6 md:py-10 px-4 md:px-8 lg:px-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-[30px] md:text-[44px] lg:text-[54px] font-bold text-[#120A2C] leading-[1.2]">
            <span className="text-purple-600">Our mission</span> to make hiring easy
          </h2>

          <p className="mt-4 text-gray-600 text-sm md:text-base leading-relaxed">
            We strive to build a better bridge for recruiters and talent to connect seamlessly.
            By leveraging advanced AI technology and deep human insight, we enhance the hiring
            experience, making it more efficient and effective.
          </p>

          <p className="mt-4 text-gray-600 text-sm md:text-base leading-relaxed">
            Our focus is on speed and flexibility, ensuring the perfect match between companies
            and candidates. By simplifying the process, we make recruitment easy, rewarding, and
            impactful for everyone involved.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full">
          <img
            src="teamImage.92c30cd2.png" // replace with your image
            alt="Team"
            className="w-full h-auto object-contain"
          />
        </div>

      </div>
    </div>
  );
};

export default MissionSection;