// import React from "react";

// const logos = [
//   "https://media.homans.ai/icons/trustedBy/sysfore.svg",
//   "https://media.homans.ai/icons/trustedBy/scalpally.svg",
//   "/_next/static/media/Spectrum logo.7f851380.svg",
//   "https://media.homans.ai/icons/trustedBy/Sourcebae-logo.svg",
//   "https://media.homans.ai/icons/trustedBy/insnapsys.svg",
//   "https://media.homans.ai/icons/trustedBy/codrec.svg",
//   "https://media.homans.ai/icons/trustedBy/delphic.svg",
//   "https://media.homans.ai/icons/trustedBy/rkg.svg",
//   "https://media.homans.ai/icons/trustedBy/gudge.svg",
//   "https://media.homans.ai/icons/trustedBy/adecco.svg",
//   "https://media.homans.ai/icons/trustedBy/micro.svg",
// ];

// const TrustedTeams = () => {
//   return (
//     <div className="mb-10 mt-[26px] md:mb-[70px] md:mt-[50px] lg:mb-[100px] lg:mt-[60px]">
      
//       <section className="w-full bg-white px-4 md:px-8 lg:px-16">
        
//         <div className="mx-auto max-w-6xl">
          
//           {/* Heading */}
//           <div className="mb-[14px] text-center md:mb-[20px] lg:mb-[30px]">
//             <h2 className="text-[15px] md:text-[22px] lg:text-[26px] font-bold text-[#111111]">
//               Trusted by leading teams
//             </h2>
//           </div>

//           {/* Desktop Logos */}
//           <div className="hidden lg:flex flex-wrap items-center justify-center gap-3">
//             {logos.map((logo, index) => (
//               <div
//                 key={index}
//                 className="flex h-[40px] w-[110px] md:h-[60px] md:w-[180px] items-center justify-center rounded-lg border border-[#E1E1E1] bg-white px-2 py-2"
//               >
//                 <img src={logo} alt="company logo" />
//               </div>
//             ))}
//           </div>

//           {/* Mobile Image */}
//           <div className="relative flex w-full md:hidden">
//             <div className="animate-pulse bg-zinc-100 h-[200px] w-full rounded-lg"></div>
//             <img
//               src="./public/brand-logos-mb.png"
//               alt="mobile logos"
//               className="absolute inset-0 w-full h-full object-cover"
//             />
//           </div>

//           {/* Tablet Image */}
//           <div className="relative hidden w-full md:flex lg:hidden">
//             <div className="animate-pulse bg-zinc-100 h-[100px] w-full rounded-lg"></div>
//             <img
//               src="./public/brand-logos-mb.png"
//               alt="tablet logos"
//               className="absolute inset-0 w-full h-full object-cover"
//             />
//           </div>

//         </div>
//       </section>

//       {/* Bottom Border */}
//       <img
//         src="https://media.homans.ai/watch-demo/gray-curved-bottom-border.png"
//         alt="border"
//         className="w-full"
//       />
//     </div>
//   );
// };

// export default TrustedTeams;

import React from "react";

const logos = [
  "https://media.homans.ai/icons/trustedBy/sysfore.svg",
  "https://media.homans.ai/icons/trustedBy/scalpally.svg",
"https://upload.wikimedia.org/wikipedia/commons/d/dd/Spectrum_Logo.svg",
 "https://media.homans.ai/icons/trustedBy/Sourcebae-logo.svg",
  "https://media.homans.ai/icons/trustedBy/insnapsys.svg",
  "https://media.homans.ai/icons/trustedBy/codrec.svg",
  "https://media.homans.ai/icons/trustedBy/delphic.svg",
  "https://media.homans.ai/icons/trustedBy/rkg.svg",
  "https://media.homans.ai/icons/trustedBy/gudge.svg",
  "https://media.homans.ai/icons/trustedBy/adecco.svg",
  "https://media.homans.ai/icons/trustedBy/micro.svg",
];

const TrustedTeams = () => {
  return (
    <div className="mb-10 md:mb-16 lg:mb-24 mt-8 md:mt-12 lg:mt-16">

      <section className="w-full bg-white px-4 md:px-8 lg:px-16">

        <div className="mx-auto max-w-6xl">

          {/* Heading */}
          <div className="text-center mb-6 md:mb-10 lg:mb-12">
            <h2 className="text-sm md:text-xl lg:text-2xl font-bold text-[#111111]">
              Trusted by leading teams
            </h2>
          </div>

          {/* LOGOS GRID (responsive instead of image swap) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4 items-center justify-center">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center h-[50px] md:h-[60px] border border-[#E1E1E1] rounded-lg bg-white p-2"
              >
                <img
                  src={logo}
                  alt="company logo"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Bottom Border */}
      <img
        src="https://media.homans.ai/watch-demo/gray-curved-bottom-border.png"
        alt="border"
        className="w-full"
      />
    </div>
  );
};

export default TrustedTeams;