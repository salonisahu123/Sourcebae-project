import React from "react";

const SairaWhyTeams = () => {
  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-10 lg:px-20">

      <div className="max-w-7xl mx-auto flex flex-col items-center">

        {/* Heading */}
        <h1
          className="
            text-center
            font-ivy-presto-headline1
            font-semibold
            tracking-tight
            leading-tight
            text-3xl
            sm:text-4xl
            md:text-5xl
            lg:text-6xl
            mb-8
            lg:mb-12
          "
        >
          Why teams hire smarter with Saira
        </h1>

        {/* Image */}
        <img
          src="/radhe.svg"
          alt="Why teams hire smarter with Saira"
          className="w-full max-w-6xl h-auto object-contain"
        />

      </div>

    </section>
  );
};

export default SairaWhyTeams;