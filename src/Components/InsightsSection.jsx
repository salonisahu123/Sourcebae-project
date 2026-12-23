import React from "react";

const InsightsSection = () => {
  return (
    <section className="w-full ">
      
      <div className="w-full  bg-[url('/backgorund-111-1.webp')] bg-cover h-[300px]   mx-auto flex  flex-col justify-center text-center ">
        
        {/* Heading 1 */}
        <h2 className="text-[15px] md:text-[20px] lg:text-[35px] font-semibold text-[#626060]">
          Insights At The Speed Of AI
        </h2>

        {/* Heading 2 */}
        <h3 className="text-[8px] md:text-[10px] font-bold lg:text-[17px] tracking-tight text-[#616060]">
          Where The Future Of Hiring Takes Shape.
        </h3>

      </div>

    </section>
  );
};

export default InsightsSection;