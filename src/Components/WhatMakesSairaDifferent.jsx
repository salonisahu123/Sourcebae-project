import React from 'react';
import WhatMarkSairaVideoCard from './WhatMarkSairaVideoCard';

const WhatMakesSairaDifferent = () => {
  return (
    <div className="w-full px-4 md:px-10 lg:px-16 py-12 flex flex-col items-center">
      
      {/* Heading */}
      <div className="flex flex-col items-center mb-10 max-w-4xl">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-ivy-presto-headline font-semibold text-center mb-4">
          What makes Saira different
        </h1>
        <p className="text-center text-sm md:text-lg text-gray-600 tracking-tight">
          Saira manages the entire interview process — from screening, interviewing to <br />
          scoring — so your team doesn’t have to
        </p>
      </div>

      {/* Video Card */}
      <div className="w-full max-w-7xl">
        <WhatMarkSairaVideoCard />
      </div>

    </div>
  );
};

export default WhatMakesSairaDifferent;