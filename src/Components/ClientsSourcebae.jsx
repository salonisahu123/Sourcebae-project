import React from "react";
import ClientsSourcebaeCart from "./ClientsSourcebaeCart";


const ClientsSourcebae = () => {

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white px-4 sm:px-8 lg:px-24 py-12 md:py-20 relative">
      {/* Heading */}
      <div className="text-center mb-12 md:mb-16">
        <h1 className="font-semibold text-[#120A2C] text-[28px] sm:text-[40px] md:text-[52px] lg:text-[64px]">
          Clients Love Sourcebae
        </h1>
      </div>

      {/* Slider Wrapper */}
      <ClientsSourcebaeCart/>

      <div className="h-1 w-full bg-gradient-to-r from-red-50 via-purple-500 to-yellow-50 mt-15"></div>
    </section>
  );
};

export default ClientsSourcebae;
