import React from "react";
import ButtonHAI from "./ButtonHAI";

const FutureAIWorkforce = () => {
  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10">

      <div
        className="
          w-full
          max-w-7xl
          mx-auto
          bg-[url('/cta-bg-book-demo.9cfba5a9.png')]
          bg-cover
          bg-center
          bg-no-repeat
          rounded-3xl
          flex
          items-center
          justify-center
          text-center
          px-6
          sm:px-10
          lg:px-20
          py-14
          sm:py-20
          lg:py-28
        "
      >
        <div className="max-w-3xl">

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-white">
            The Future of the AI Workforce
          </h1>

          <p className="mt-5 text-base sm:text-lg lg:text-xl text-gray-200">
            Recruitment is just the beginning.
          </p>

          <div className="mt-8 flex justify-center">
            <ButtonHAI className="bg-black text-white" />
          </div>

        </div>
      </div>

    </section>
  );
};

export default FutureAIWorkforce;