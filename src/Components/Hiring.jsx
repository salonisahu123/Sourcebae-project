import React from "react";
import Button from "./Button";

const Hiring = () => {
  return (
    <div
      className="
        relative
        min-h-[60vh] lg:min-h-[70vh]
        py-10 sm:py-14 lg:py-16
        px-4 sm:px-8 md:px-10 lg:px-20 xl:px-32
        flex flex-col items-center justify-center
        overflow-hidden
        border-b-1 border-gray-200
      "
    >
      {/* CTA BOX */}
      <div
        className="
          relative z-10
          w-full min-h-[420px] sm:min-h-[480px] lg:min-h-[520px]
          bg-[url('/cta.png')] bg-cover bg-center bg-no-repeat
          rounded-3xl border border-gray-200
          flex flex-col items-center justify-center text-center
          p-6 sm:p-10
        "
      >
        {/* LEFT IMAGES */}
        <img
          src="/cta-left-3.png"
          alt=""
          className="hidden md:block absolute top-[15%] left-[6%]
                     w-16 h-16 bg-white p-2 rounded-2xl
                     border border-gray-200 rotate-[-12deg]"
        />

        <img
          src="/cta-left-4.png"
          alt=""
          className="hidden lg:block absolute bottom-[22%] left-[18%]
                     w-14 h-14 bg-white p-2 rounded-2xl
                     border border-gray-200 rotate-[12deg]"
        />

        {/* RIGHT IMAGES */}
        <img
          src="/cta-right-1.png"
          alt=""
          className="hidden md:block absolute top-[18%] right-[6%]
                     w-16 h-16 bg-white p-2 rounded-2xl
                     border border-gray-200 rotate-[12deg]"
        />

        <img
          src="/cta-right-2.png"
          alt=""
          className="hidden lg:block absolute bottom-[20%] right-[18%]
                     w-14 h-14 bg-white p-2 rounded-2xl
                     border border-gray-200 rotate-[-12deg]"
        />

        {/* TEXT */}
        <h1
          className="
            text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl
            font-semibold leading-tight
            mb-8 z-10
          "
        >
          The New Era Of Hiring Is Finally Here
          <br className="hidden sm:block" />
          And Sourcebae Has Your Back!
        </h1>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full z-10">
          <Button>Book a Consulting Call</Button>

          <a href="/developer/register">
          <button
            className="
              w-full sm:w-[250px] max-w-[250px]
              py-3 px-6 text-base sm:text-lg
              bg-gradient-to-r from-black to-gray-600
              text-white rounded-lg
              hover:scale-105 transition
            "
          >
            Apply as Talent
          </button>
          </a>
        </div>
      </div>


    </div>
  );
};

export default Hiring;
