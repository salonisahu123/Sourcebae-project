import React from "react";
import WhatMarkSairaVideoCard from "./WhatMarkSairaVideoCard";

const WhatMakesSairaDifferent = () => {
  return (
    <section className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 py-12 sm:py-16 lg:py-20 flex flex-col items-center">

      {/* Heading */}
      <div className="w-full max-w-5xl flex flex-col items-center mb-10 lg:mb-14">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-ivy-presto-headline font-semibold text-center leading-tight mb-4">
          What makes Saira different
        </h1>

        <p className="text-center text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed max-w-4xl">
          Saira manages the entire interview process — from screening,
          interviewing to scoring — so your team doesn’t have to.
        </p>
      </div>

      {/* Video Card */}
      <div className="w-full max-w-7xl">
        <WhatMarkSairaVideoCard />
      </div>

    </section>
  );
};

export default WhatMakesSairaDifferent;