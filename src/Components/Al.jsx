// import React from "react";
// import Navbaar from "../Components/Navbaar";
// import { PiSealCheckBold } from "react-icons/pi";
// import Button from "./Button";

// const Al = () => {
//   return (
//     <div className="min-h-screen w-full border-b-4 
//       [border-image:linear-gradient(to_right,#fef2f2,#a855f7,#fef9c3)_1]
//     ">
//       <Navbaar />

//       {/* Parent */}
//       <div className="py-10 sm:py-14 lg:py-20 px-6 sm:px-12 lg:px-32">
        
//         {/* Content */}
//         <div
//           className="
//             min-h-[80vh]
//             w-full
//             flex
//             flex-col
//             lg:flex-row
//             gap-12 lg:gap-30
//           "
//         >
          
//           {/* Left Section */}
//           <div className="w-full lg:w-1/2 flex flex-col items-start">
//             <h1
//               className="
//                 text-4xl sm:text-5xl lg:text-7xl
//                 font-bold
//                 leading-tight
//                 mb-6 sm:mb-8 lg:mb-10
//               "
//             >
//               Smarter Hiring <br /> Starts Here. Fast, <br /> Reliable, AI- <br />Powered
//             </h1>

//             <p
//               className="
//                 text-base sm:text-lg lg:text-2xl
//                 text-gray-600
//                 mb-6 sm:mb-8 lg:mb-10
//                 leading-7 sm:leading-8
//               "
//             >
//               At Sourcebae, we don’t just fill roles — we build your team <br className="hidden sm:block" />
//               with pre-vetted, high-performing talent in days, not weeks. <br className="hidden sm:block" />
//               Our AI-powered platform combines intelligent automation <br className="hidden sm:block" />
//               with expert human validation to deliver top-tier candidates, <br className="hidden sm:block" />
//               faster and smarter.
//             </p>

//             <p
//               className="
//                 text-base sm:text-lg lg:text-2xl
//                 text-gray-600
//                 leading-7 sm:leading-8
//                 mb-6 sm:mb-8
//               "
//             >
//               Whether you're scaling your startup or expanding <br className="hidden sm:block" />
//               enterprise operations, Sourcebae helps you hire right — <br className="hidden sm:block" />
//               the first time.
//             </p>

//             <h2 className="flex items-center gap-2 text-base sm:text-lg lg:text-xl font-bold">
//               <PiSealCheckBold className="text-2xl sm:text-3xl text-[#6B00B0]" />
//               Faster Hiring. Better Matches. Zero Guesswork.
//             </h2>

//             <a href="/access-of-top-developers" className="mt-8 sm:mt-10 w-full sm:w-auto">
//               <Button> Start Hiring Now</Button>
//             </a>
//           </div>

//           {/* Right Section */}
//           <div
//             className="
//               w-full lg:w-1/2
//               flex
//               items-center
//               justify-center
//               bg-[url('/who-we-r-bg.png')]
//               bg-cover
//               bg-right
//               mt-10 lg:mt-0
//             "
//           >
//             <img
//               src="/why-sb-top-banner.png"
//               alt="Sourcebae Hiring"
//               className="w-full max-w-[720] h-auto"
//             />
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Al;


import React from "react";
import Navbaar from "../Components/Navbaar";
import { PiSealCheckBold } from "react-icons/pi";
import Button from "./Button";

const Al = () => {
  return (
    <div className="min-h-screen w-full border-b-4 [border-image:linear-gradient(to_right,#fef2f2,#a855f7,#fef9c3)_1]">

      <Navbaar />

      <div className="py-10 sm:py-14 lg:py-20 px-6 sm:px-12 lg:px-32">

        <div className="min-h-[80vh] w-full flex flex-col lg:flex-row gap-12 lg:gap-24">

          {/* LEFT */}
          <div className="w-full lg:w-1/2 flex flex-col">

            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold leading-tight mb-6 sm:mb-8 lg:mb-10">
              Smarter Hiring Starts Here. Fast, Reliable, AI-Powered
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 lg:mb-10 leading-7 sm:leading-8">
              At Sourcebae, we don’t just fill roles — we build your team with
              pre-vetted, high-performing talent in days, not weeks. Our AI-powered
              platform combines intelligent automation with expert human validation
              to deliver top-tier candidates, faster and smarter.
            </p>

            <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 leading-7 sm:leading-8">
              Whether you're scaling your startup or expanding enterprise operations,
              Sourcebae helps you hire right — the first time.
            </p>

            <h2 className="flex items-center gap-2 text-base sm:text-lg lg:text-xl font-bold">
              <PiSealCheckBold className="text-2xl sm:text-3xl text-[#6B00B0]" />
              Faster Hiring. Better Matches. Zero Guesswork.
            </h2>

            <a href="/access-of-top-developers" className="mt-8 sm:mt-10 w-full sm:w-auto">
              <Button>Start Hiring Now</Button>
            </a>

          </div>

          {/* RIGHT */}
          <div className="w-full lg:w-1/2 flex items-center justify-center mt-10 lg:mt-0 bg-[url('/who-we-r-bg.png')] bg-cover bg-center">

            <img
              src="/why-sb-top-banner.png"
              alt="Sourcebae Hiring"
              className="w-full max-w-[720px] h-auto"
            />

          </div>

        </div>
      </div>
    </div>
  );
};

export default Al;
