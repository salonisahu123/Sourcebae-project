import React from "react";

const SairaWhatIsSaira = () => {
  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-10 lg:px-20">

      <div
        className="
          max-w-7xl
          mx-auto
          rounded-3xl
          bg-[url('/what-is-saira-bg.21a1375f.jpeg')]
          bg-cover
          bg-center
          bg-no-repeat
          overflow-hidden
        "
      >

        <div className="flex flex-col lg:flex-row items-center">

          {/* Image */}
          <div className="w-full lg:w-1/2 flex justify-center items-center p-8 sm:p-10">

            <img
              src="/sairaImage2.svg"
              alt="Saira"
              className="w-full max-w-sm sm:max-w-md lg:max-w-lg h-auto object-contain"
            />

          </div>

          {/* Content */}
          <div className="w-full lg:w-1/2 text-white p-6 sm:p-8 lg:p-10">

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-ivy-presto-headline1 font-semibold leading-tight mb-6">
              What is Saira?
            </h1>

            <p className="text-base sm:text-lg leading-relaxed mb-5">
              Saira is your AI recruiter - it runs interviews for you, around
              the clock. She asks follow-ups, evaluates responses, and delivers
              clear candidate reports so you decide faster.
            </p>

            <p className="text-base sm:text-lg leading-relaxed mb-5">
              <span className="font-semibold">
                AI-Driven Interviews -
              </span>{" "}
              Conduct role-specific conversations that assess skills,
              behavior, and communication.
            </p>

            <p className="text-base sm:text-lg leading-relaxed mb-5">
              <span className="font-semibold">
                Smart Evaluation & Reports -
              </span>{" "}
              Instant scorecards, transcripts, and highlights for every
              candidate.
            </p>

            <p className="text-base sm:text-lg leading-relaxed">
              <span className="font-semibold">
                Built for Scale -
              </span>{" "}
              Works for tech and non-tech roles, 24/7, with automated reminders
              and proctoring.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default SairaWhatIsSaira;