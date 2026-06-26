
import React from "react";

const SairaWhether = () => {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-[15px] md:px-[30px] xl:px-[60px] mb-18">

      <section
        className="box-border flex h-[316px] w-full flex-col items-center justify-center gap-8 rounded-3xl px-4 cxl:px-[171px]"
        style={{
          backgroundImage: "url(/bgSaira.6ad4b3b6.svg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        {/* Header */}
        <header className="flex flex-col items-center gap-5 max-md:w-full">

          <h2
            className="text-center text-[20px] font-FontABC font-bold text-white md:text-[30px] md:leading-[35px] lg:text-[39px] lg:leading-[45px]"
            
          >
            Whether it's 50 or 10,000+ interviews,
            <br/>
            Saira scales with your needs.
          </h2>

          <p className="px-[15px] text-center text-[16px] text-white md:text-[20px] font-inter max-md:text-lg max-sm:text-base">
            Pay only for what you use. No bundles. No contracts.
          </p>
          <a href="/meet-schedule">
          <button className="h-[50px] w-[210px] cursor-pointer rounded-xl border border-solid border-violet-600 bg-white px-5 py-3.5 text-base font-bold leading-4 text-violet-600 transition-colors duration-200 hover:bg-violet-50 max-sm:h-11 max-sm:w-[140px] max-sm:px-4 max-sm:py-3 max-sm:text-sm">
          Start free interviews
        </button> 
        </a>

        </header>

        {/* Button
        */}

      </section>

    </div>
  );
};

export default SairaWhether;
