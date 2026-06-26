import React from "react";
import { FaCirclePlay } from "react-icons/fa6";

const CompaniesAreTalkingcard = () => {

  const cartDetails = [
    { id: 1, image: "/2.png", image2: "/4.png" },
    { id: 2, image: "/1.png", image2: "/5.png" },
    { id: 3, image: "/3.png", image2: "/6.png" }
  ];

  return (
    <div className="w-full flex flex-col py-8 px-4">

      {/* Heading */}
      <div className="w-full bg-white text-center py-4">
        <h1 className="text-xl sm:text-3xl md:text-5xl font-semibold font-ivy-presto-headline1">
          See what other companies are talking
        </h1>
      </div>

      {/* Cards */}
      <div
        className="
          max-w-6xl
          mx-auto
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-4
          mt-8
        "
      >
        {cartDetails.map((item) => (
          <div
            key={item.id}
            className="
              bg-[#744BFF]
              rounded-3xl
              flex
              flex-col
              items-center
              p-2
            "
          >
            {/* Company Image */}
            <img
              src={item.image}
              alt="Company logo"
              className="w-full rounded-2xl object-contain p-4"
            />

            <div className="w-full flex items-center justify-between px-4 pb-4">
              <img className="h-12 sm:h-14 md:h-16" src={item.image2} alt="" />
              <FaCirclePlay className="text-white text-2xl sm:text-3xl" />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default CompaniesAreTalkingcard;