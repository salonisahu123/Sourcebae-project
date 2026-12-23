import React, { useRef, useState } from "react";



const testimonials = [
  {
    name: "Amit Bansal",
    role: "Talent Acquisition Head, TechFin Labs",
    text: "We replaced a manual screening process that took 3-4 days per role with Homans.ai's AI recruiter, and the results were almost instant. Every candidate report felt tailor-made, with insights that helped our hiring managers make faster decisions. It's like having a 24/7 recruiting team on autopilot.",
    bg: "bg-gradient-to-br from-[#EAE4FF] to-[#E5F1FF]",
  },
  {
    name: "Priya Mehra",
    role: "Senior HR Manager, CloudNova",
    text: "Homans.ai helped us scale without burning out our HR team. Their AI agent handled 90% of our initial  interviews with precise scoring on skills, communication, and behavior. The reporting was so detailed that our team trusted the AI more than some external recruiters.",
    bg: "bg-[#F7F4E9]",
  },
  {
    name: "Rahul Kapoor",
    role: "Co-founder, Loopstack",
    text: "We onboarded Homans.ai in under a day and started seeing qualified candidates within 24 hours. The speed and accuracy are unmatched, especially for a fast-growing startup like ours, where every hour counts.",
    bg: "bg-[#DFF2E1]",
  },
  {
    name: "Nisha Rathi",
    role: "Director of People Operations, Codexa Systems",
    text: "The AI interviewer evaluated cultural fit, soft skills, and even flagged red flags  we might've missed. It's efficient, unbiased, and surprisingly human-like.",
    bg: "bg-[#E2E6FF]",
  },
  {
    name: "Varun Sethi",
    role: "VP Engineering, Databloom",
    text: "We receive structured report cards that include behavioral analysis and coding scores, all before we even speak with the candidate. It's drastically improved our hiring accuracy.",
    bg: "bg-gradient-to-br from-[#F0ECEC] to-[#EAE4FF]",
  },
];

const Testimonials = () => {
const scrollRef = useRef(null);
const [active, setActive] = useState(0);

const scrollToIndex = (index) => {
  const container = scrollRef.current;

  if (!container) return; // safety

  const card = container.children[0]; // first card
  const gap = 16; // gap-4 = 16px

  const cardWidth = card.offsetWidth + gap;

  container.scrollTo({
    left: index * cardWidth,
    behavior: "smooth",
  });

  setActive(index);
};

  return (
    <div className="w-full py-10">
      

      <h2 className="text-center text-[30px] md:text-[54px] xl:text-[60px] font-extrabold text-[#111111] leading-tight">
        What our clients say
      </h2>

      <div className="relative w-full mt-6 md:mt-10">
         
        <div ref={scrollRef}  className="flex gap-4 md:gap-6  overflow-x-auto snap-x snap-mandatory scroll-smooth px-4 md:px-[10%] no-scrollbar">
          
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="snap-center shrink-0 no-scrollbar w-[85vw] sm:w-[420px] md:w-[500px]"
            >
              <div
                className={`min-h-[280px] md:min-h-[360px] h-full no-scrollbar p-5 md:p-6 rounded-xl md:rounded-2xl flex flex-col justify-between ${item.bg}`}
              >
             
                <div>
                  <img
                    src="/quotes.svg"
                    alt="quote"
                    className="w-6 md:w-10"
                  />

                  <p className="mt-3 md:mt-6 text-sm md:text-lg font-medium text-black leading-relaxed">
                    {item.text}
                  </p>
                </div>

          
                <div>
                  <h5 className="text-sm md:text-xl font-extrabold uppercase">
                    {item.name}
                  </h5>
                  <p className="text-xs md:text-sm text-gray-500">
                    {item.role}
                  </p>
                </div>

              </div>
            </div>
          ))}

        </div>

       
      <div className="flex justify-center gap-2 mt-6">
  {testimonials.map((_, i) => (
    <button
      key={i}
      onClick={() => scrollToIndex(i)}
      className={`h-2.5 rounded-full transition-all duration-300 ${
        active === i
          ? "w-5 bg-violet-600"
          : "w-2.5 bg-[#D6CAFF]"
      }`}
    />
  ))}
</div>
      </div>
    </div>
  );
};

export default Testimonials;  