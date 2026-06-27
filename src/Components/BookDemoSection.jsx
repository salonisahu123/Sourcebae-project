
import React from "react";

const BookDemoSection = () => {
  return (
    <div className="w-full bg-white">
      <main className="flex flex-col lg:flex-row items-start gap-10 px-4 py-8 md:px-10 lg:px-16 lg:py-20 lg:gap-12">

        {/* LEFT CONTENT */}
        <section className="w-full lg:w-1/2 flex flex-col items-center lg:items-start gap-5 lg:gap-7">

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-neutral-900 text-center lg:text-left">
            Get a free Homans demo
          </h1>

          <p className="text-base md:text-lg leading-7 text-[#4D4A54] text-center lg:text-left max-w-xl">
            Saira conducts asynchronous video interviews to make your hiring process faster and easier, and delivers unbiased, data-backed results.
          </p>

          {/* RESPONSIVE IMAGE WRAPPER */}
          <div className="w-full max-w-[600px] rounded-2xl overflow-hidden">
            <img
              src="/top-banner-book-demo.e9c5d780.svg"
              alt="Demo Banner"
              className="w-full h-auto object-contain"
            />
          </div>

        </section>

        {/* RIGHT CALENDLY */}
        <div className="w-full lg:w-1/2 h-[600px] md:h-[750px] lg:h-[745px]">
          <iframe
            src="https://calendly.com/shivangi-homans/30min?embed_type=Inline&embed_domain=1"
            width="100%"
            height="100%"
            frameBorder="0"
            title="Calendly Scheduling Page"
            className="rounded-2xl"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </main>
    </div>
  );
};

export default BookDemoSection;