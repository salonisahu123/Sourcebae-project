import React from "react";

const benefits = [
  "A dedicated partner manager",
  "Performance-based incentives",
  "Marketing kits, demo access, and co-branded assets",
  "Transparent dashboards to track leads, earnings, & usage",
];

const GrowthSection = () => {
  return (
    <main className="overflow-hidden bg-white py-10 pb-0">
      
      {/* -------- Section 1 -------- */}
      <section className="flex w-full flex-col items-center bg-[#F7F4E9] px-[18px] py-[30px] md:px-[30px] md:py-[70px] xl:px-[109px]">
        
        <div className="flex flex-col gap-[20px] md:gap-[40px] xl:flex-row xl:gap-[65px]">
          
          {/* Left Content */}
          <div className="flex flex-col justify-center xl:w-[529px]">
            
            <h1 className="text-[30px] font-extrabold leading-[36px] tracking-tighter md:text-[52px] md:leading-[62px]">
              Built to help you grow
            </h1>

            <div className="mt-[24px]">
              
              <h2 className="text-[20px] font-semibold">
                Every partner gets access to:
              </h2>

              {/* List */}
              <ul className="mt-6 flex flex-col gap-[10px]">
                {benefits.map((item, index) => (
                  <li key={index} className="flex items-center gap-2">
                    
                    {/* Icon */}
                    <div className="flex size-[20px] md:size-[26px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#9f82ff] to-[#744bff]">
                      <span className="text-white text-sm">✔</span>
                    </div>

                    {/* Text */}
                    <span className="text-[14px] md:text-[16px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

            </div>
          </div>

          {/* Right Image */}
          <div className="relative w-full max-w-[708px] xl:w-[627px]">
            
            <img
              src="https://media.homans.ai/production/images/image/webp/1749503075447.webp"
              alt="Partner benefits"
              className="w-full rounded-[12px] border border-[#E9E9F4] object-cover md:rounded-[18px] xl:rounded-[26px]"
            />

            {/* Background effect */}
            <img
              src="https://media.homans.ai/production/images/image/webp/1749506562285.webp"
              alt="effect"
              className="pointer-events-none hidden sm:block absolute -left-[62px] -top-[62px] w-[150px] md:w-[250px]"
            />
          </div>

        </div>
      </section>

      {/* -------- Section 2 -------- */}
      <section className="relative flex min-h-[300px] w-full flex-col md:min-h-[365px] ">
        
        {/* Background */}
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/70b3831e9d69ff130e357de58c612204ea259b7d?placeholderIfAbsent=true"
          alt="background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="relative z-10 flex flex-col items-center px-[18px] py-[30px] md:px-[30px] md:py-[70px] xl:pt-[100px] xl:pb-[70px]">
          
          {/* Overlay */}
          <img
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/d73cbb97ace93cf196752ca7e7527f18ee9d418c?placeholderIfAbsent=true"
            alt="overlay"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="relative max-w-[1124px] text-center">
            
            <h2 className="text-[30px] md:text-[52px] font-extrabold tracking-tighter">
              Join us on this journey
            </h2>

            <p className="mt-[18px] text-[16px] md:text-[18px] xl:text-[22px] text-neutral-600">
              As we continue to develop and deploy AI agents across various business
              functions, we invite you to be part of this transformative journey.
              Together, we can build a future where work is more fulfilling,
              efficient, and human-centric.
            </p>

            {/* Button */}
            <div className="mt-[16px] ">
                <a href="/meet-schedule">
              <button className="min-h-[50px] w-[177px] rounded-xl bg-violet-600 px-5 py-4 text-white font-bold">
                Join us
              </button>
              </a>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default GrowthSection;