import React from "react";

const MeetSairaPartner = () => {
  return (
    <section className="flex w-full flex-col items-center justify-center bg-indigo-50 px-[18px] py-[30px] text-neutral-900 md:px-[30px] md:py-[50px] xl:px-[109px] xl:py-[70px] mt-10">
      
      <div className="flex flex-col items-center gap-[20px] md:gap-[40px] xl:flex-row xl:gap-[65px]">
        
        {/* Image */}
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/1b8709d91954709ab41706aab8ceac9783e20395?placeholderIfAbsent=true"
          alt="Saira AI recruiter interface"
          className="aspect-[1.3] w-full max-w-full rounded-[12px] object-contain md:w-[627px] md:rounded-[18px] xl:rounded-[26px]"
        />

        {/* Content */}
        <div className="md:w-[529px]">
          
          <h1 className="text-[30px] font-extrabold leading-[36px] tracking-tighter md:text-[48px] md:leading-[51px] xl:text-[52px] xl:leading-[60px]">
            Meet Saira — <br /> your AI recruiter
          </h1>

          <div className="mt-[14px] md:mt-[20px] xl:mt-[30px]">
            
            <h2 className="font-inter text-xl font-semibold tracking-tight">
              Saira conducts structured interviews across:
            </h2>

            {/* List */}
            <div className="mt-7 flex gap-[17px]">
              
              {/* Left vertical line image */}
              <img
                src="https://media.homans.ai/production/images/image/svg+xml/1749479824708.svg"
                alt="steps"
                className="h-[112px] w-[13px]"
              />

              {/* List items */}
              <ul className="text-lg font-medium">
                <li>Verbal communication</li>
                <li className="mt-6">Behavioral and soft-skill evaluation</li>
                <li className="mt-6">Coding tests (for tech roles)</li>
              </ul>
            </div>

            {/* Description */}
            <p className="mt-7 text-base leading-6">
              She delivers real-time, bias-free report cards—helping companies
              make fast, informed hiring decisions at scale.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetSairaPartner;