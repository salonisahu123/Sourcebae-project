import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import Button from "./Button";

const WeHelp = () => {
  const card = [
    {
      id: 1,
      image: "/who-we-help-1.png",
      title: "For Startups",
      description:
        "Get products to market faster with flexible, high-performance talent",
    },
    {
      id: 2,
      image: "/who-we-help-2.png",
      title: "For Growth",
      description:
        "Build cross-functional teams across tech, operations, product & analytics",
    },
    {
      id: 3,
      image: "/who-we-help-3.png",
      title: "For Enterprise",
      description:
        "Hire at scale, streamline vendor management, & reduce cost-per-hire in high-volume environments",
    },
  ];

  return (
    <div className="min-h-screen w-full flex flex-col items-center font-Fontfamily">
      
      {/* Heading */}
      <div className="text-center pt-24">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold">
          Who We Help
        </h1>
        <p className="text-lg tracking-wide text-gray-500 leading-relaxed mt-6">
          Different growth stages need different hiring playbooks.
          <br /> Let us help you build the right one.
        </p>
      </div>

      {/* Cards */}
      <div className="w-full px-6 sm:px-10 py-16 flex flex-wrap gap-10 justify-center">
        {card.map((data) => (
          <div
            key={data.id}
            className="w-full sm:w-[22rem] lg:w-[27vw] rounded-3xl p-10 flex flex-col items-center text-center border border-gray-200"
          >
            {/* Image */}
            <div className="w-full max-w-[18rem] mb-8">
              <img
                src={data.image}
                alt={data.title}
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Content */}
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">
              {data.title}
            </h2>

            <p className="text-gray-700 text-base sm:text-lg mb-6">
              {data.description}
            </p>

            <a
              href="/access-of-top-developers"
              className="flex items-center gap-2 text-lg font-medium text-blue-900 hover:gap-4 transition-all"
            >
              Know More
              <IoIosArrowRoundForward className="text-2xl" />
            </a>
          </div>
        ))}
      </div>

      {/* Button */}
      <Button className="mb-20">Book a Consulting Call</Button>

    </div>
  );
};

export default WeHelp;
