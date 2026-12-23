import React from "react";
import { FaCirclePlay } from "react-icons/fa6";

const CompaniesAreTalkingcard = () => {
  const cartDetails = [
    { id: 1, image: "/2.png", image2: "/4.png" },
    { id: 2, image: "/1.png", image2: "/5.png" },
    { id: 3, image: "/3.png", image2: "/6.png" },
  ];

  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
      
      {/* Heading */}
      <div className="w-full text-center mb-10 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-semibold font-ivy-presto-headline1 leading-tight">
          See what other companies are talking
        </h1>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cartDetails.map((item) => (
          <div
            key={item.id}
            className="bg-[#744BFF] rounded-3xl flex flex-col justify-between overflow-hidden shadow-md hover:shadow-xl transition"
          >
            {/* Top Image */}
            <div className="w-full p-4 sm:p-5">
              <img
                src={item.image}
                alt="Company"
                className="w-full h-auto object-contain rounded-2xl"
              />
            </div>

            {/* Bottom */}
            <div className="flex items-center justify-between px-5 pb-5">
              <img
                src={item.image2}
                alt="Company Logo"
                className="h-10 sm:h-12 md:h-14 lg:h-16 object-contain"
              />

              <button
                type="button"
                aria-label="Play testimonial video"
                className="text-white text-2xl sm:text-3xl md:text-4xl cursor-pointer hover:scale-110 transition duration-300"
              >
                <FaCirclePlay />
              </button>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default CompaniesAreTalkingcard;