// import React from "react";
// import { IoMdStar } from "react-icons/io";
// import Button from "./Button";

// const Textdiv = () => {
//   const ratingData = [
//     {
//       id: 1,
//       icon: "/google-icon.png",
//       rating: "5.0",
//       link: "https://www.google.com/search?q=sourcebae+reviews",
//     },
//     {
//       id: 2,
//       icon: "/trustpilot-icon.png",
//       rating: "4.7",
//       link: "https://www.trustpilot.com/review/sourcebae.com",
//     },
//     {
//       id: 3,
//       icon: "/g2.png",
//       rating: "4.9",
//       link: "https://www.g2.com/products/sourcebae/reviews",
//     },
//   ];

//   return (
//     <section
//       className="
//         min-h-screen
//         bg-[url('/mobile-home-hero-bg..png')]
//         bg-cover
//         bg-center
//         relative
//         flex
//         items-center
//         justify-center
//         text-center
//         px-4
//         sm:px-6
//         lg:px-12
//         font-Fontfamily
//       "
//     >
//       {/* overlay */}
//       <div className="absolute inset-0 bg-white/0"></div>

//       <div className="relative max-w-6xl w-full">

//         {/* badge */}
//         <div className="flex items-center justify-center gap-3 mt-16 sm:mt-20 mb-6 sm:mb-8">
//           <img
//             src="/linkedin.png"
//             alt="LinkedIn"
//             className="h-5 sm:h-6 md:h-8"
//           />
//           <h3 className="text-base sm:text-lg md:text-xl font-bold">
//             Top 10 Indian Startup
//           </h3>
//         </div>

//         {/* heading */}
//         <h1 className="
//           text-3xl
//           sm:text-4xl
//           md:text-5xl
//           lg:text-6xl
//           xl:text-7xl
//           font-extrabold
//           leading-tight
//         ">
//           AI-Powered Platform To <br />
//           Find{" "}
//           <span className="bg-gradient-to-r from-pink-400 to-purple-600 bg-clip-text text-transparent">
//             World-Class
//           </span>{" "}
//           Global Talent
//         </h1>

//         {/* description */}
//         <p className="
//           mt-4
//           sm:mt-5
//           text-sm
//           sm:text-base
//           md:text-lg
//           lg:text-2xl
//           max-w-3xl
//           mx-auto
//         ">
//           We're the first AI staffing company built for hiring the top talent
//         </p>

//         {/* button */}
//         <div className="mt-6 sm:mt-8 flex justify-center">
//           <a href="/access-of-top-developers">
//           <Button>Book a Consulting Call</Button>
//           </a>
//         </div>

//         {/* ratings */}
//         <div className="
//           flex
//           flex-wrap
//           justify-center
//           gap-3
//           sm:gap-4
//           mt-6
//           sm:mt-10
//         ">
//           {ratingData.map((item) => (
//             <a
//               key={item.id}
//               href={item.link}
//               target="_blank"
//               rel="noreferrer"
//               className="
//                 flex
//                 items-center
//                 gap-2
//                 sm:gap-3
//                 bg-gray-50
//                 px-3
//                 sm:px-4
//                 py-2
//                 rounded-xl
//                 border
//                 border-gray-200
//                 hover:scale-105
//                 transition
//               "
//             >
//               {/* icon */}
//               <div className="relative pr-2 sm:pr-3">
//                 <img
//                   src={item.icon}
//                   alt="rating"
//                   className="h-4 sm:h-5 md:h-6"
//                 />
//                 <span className="absolute right-0 top-1 bottom-1 w-[1px] bg-gray-300" />
//               </div>

//               {/* rating */}
//               <h1 className="text-lg sm:text-xl md:text-2xl font-bold">
//                 {item.rating}
//               </h1>

//               {/* star */}
//               <IoMdStar className="text-yellow-400 text-base sm:text-lg" />
//             </a>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Textdiv;


import React from "react";
import { IoMdStar } from "react-icons/io";
import Button from "./Button";

const Textdiv = () => {
  const ratingData = [
    {
      id: 1,
      icon: "/google-icon.png",
      rating: "5.0",
      link: "https://www.google.com/search?q=sourcebae+reviews",
    },
    {
      id: 2,
      icon: "/trustpilot-icon.png",
      rating: "4.7",
      link: "https://www.trustpilot.com/review/sourcebae.com",
    },
    {
      id: 3,
      icon: "/g2.png",
      rating: "4.9",
      link: "https://www.g2.com/products/sourcebae/reviews",
    },
  ];

  return (
    <section
      className="
        bg-[url('/mobile-home-hero-bg..png')]
        bg-cover
        bg-center
        relative
        flex
        items-center
        justify-center
        text-center
        px-4
        sm:px-6
        lg:px-12
        font-Fontfamily
      "
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-white/0"></div>

      <div className="relative max-w-6xl w-full">

        {/* badge */}
        <div className="flex items-center justify-center gap-3 mt-16 sm:mt-20 mb-6 sm:mb-8">
          <img
            src="/linkedin.png"
            alt="LinkedIn"
            className="h-5 sm:h-6 md:h-8"
          />
          <h3 className="text-base sm:text-lg md:text-2xl font-bold">
            Top 10 Indian Startup
          </h3>
        </div>

        {/* heading */}
        <h1 className="
          text-3xl
          sm:text-4xl
          md:text-5xl
          lg:text-6xl
          xl:text-7xl
          font-extrabold
          leading-tight
        ">
          AI-Powered Platform To <br />
          Find{" "}
          <span className="bg-gradient-to-r from-pink-400 to-purple-600 bg-clip-text text-transparent">
            World-Class
          </span>{" "}
          Global Talent
        </h1>

        {/* description */}
        <p className="
          mt-4
          sm:mt-5
          text-sm
          sm:text-base
          md:text-lg
          lg:text-2xl
          max-w-3xl
          mx-auto
        ">
          We're the first AI staffing company built for hiring the top talent
        </p>

        {/* button */}
        <div className="mt-6 sm:mt-8 flex justify-center">
          <a href="/access-of-top-developers">
          <Button>Book a Consulting Call</Button>
          </a>
        </div>

        {/* ratings */}
        <div className="
          flex
          flex-wrap
          justify-center
          gap-3
          sm:gap-4
          mt-6
          sm:mt-10
        ">
          {ratingData.map((item) => (
            <a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="
                flex
                items-center
                gap-2
                sm:gap-3
                bg-gray-50
                px-3
                sm:px-4
                py-2
                rounded-xl
                border
                border-gray-200
                hover:scale-105
                transition
              "
            >
              {/* icon */}
              <div className="relative pr-2 sm:pr-3">
                <img
                  src={item.icon}
                  alt="rating"
                  className="h-4 sm:h-5 md:h-6"
                />
                <span className="absolute right-0 top-1 bottom-1 w-[1px] bg-gray-300" />
              </div>

              {/* rating */}
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold">
                {item.rating}
              </h1>

              {/* star */}
              <IoMdStar className="text-yellow-400 text-base sm:text-lg" />
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
  
export default Textdiv;
