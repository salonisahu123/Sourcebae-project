import React from "react";
import ClientsSourcebaeCart from "./ClientsSourcebaeCart";

const ClientsSourcebae = () => {
  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 py-12 sm:py-16 lg:py-20 relative">
      
      {/* Heading */}
      <div className="text-center mb-10 sm:mb-12 lg:mb-16">
        <h1 className="font-semibold text-[#120A2C] text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight">
          Clients Love Sourcebae
        </h1>
      </div>

      {/* Slider Wrapper */}
      <ClientsSourcebaeCart />

      {/* Bottom Gradient Line */}
      <div className="mt-10 sm:mt-12 lg:mt-16 h-1 w-full bg-gradient-to-r from-red-50 via-purple-500 to-yellow-50"></div>

    </section>
  );
};

export default ClientsSourcebae;