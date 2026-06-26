import React from "react";
import ClientsSourcebaeCart from "../Components/ClientsSourcebaeCart";

const ClientAndTalentLoveSourcebae = () => {
  return (
    <div
      className="
        w-full
       
        px-4 sm:px-8 md:px-12 lg:px-20
        py-10 sm:py-14 md:py-16
       
      "
    >
      <div className="h-1 w-full bg-gradient-to-r from-red-200 via-purple-500 to-yellow-50 mb-5"></div>

      <h1
        className="
          text-center
          text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl
          tracking-tight
          font-semibold
          mb-2 sm:mb-5 md:mb-1
        "
      >
        Clients & Talent Love Sourcebae
      </h1>

      <ClientsSourcebaeCart />
      <div className="h-1 w-full bg-gradient-to-r from-red-300 via-purple-500 to-yellow-200 mt-15"></div>

    </div>
  );
};

export default ClientAndTalentLoveSourcebae;
