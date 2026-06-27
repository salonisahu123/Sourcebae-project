import React from "react";

const SairaTransform = () => {
  const stats = [
    {
      number: "10,000+",
      title: "Interviews completed",
      desc: "Manual screening replaced at scale",
    },
    {
      number: "10×",
      title: "faster hiring cycles",
      desc: "From weeks to days",
    },
    {
      Up: "Up to",
      number: "90%",
      title: "lower interview costs",
      desc: "Less effort, better outcomes",
    },
  ];

  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-10">

      <div
        className="
          w-full
          max-w-7xl
          mx-auto
          bg-[url('/dot-bg.webp')]
          bg-cover
          bg-center
          rounded-3xl
          py-10
          sm:py-14
          lg:py-16
          px-4
          sm:px-8
          lg:px-12
          flex
          flex-col
          items-center
        "
      >
        {/* Heading */}
        <h1 className="font-ivy-presto-headline1 font-semibold tracking-tight text-center leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
          Saira Transform – Hiring teams are moving faster with Saira
        </h1>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full mt-10 lg:mt-14">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm text-center p-6 sm:p-8 lg:p-10"
            >
              <h2 className="font-bold leading-tight">

                {item.Up && (
                  <span className="block text-lg sm:text-xl font-semibold">
                    {item.Up}
                  </span>
                )}

                <span className="text-4xl sm:text-5xl lg:text-6xl">
                  {item.number}
                </span>

              </h2>

              <p className="mt-4 text-lg sm:text-xl font-medium">
                {item.title}
              </p>

              <p className="mt-2 text-sm sm:text-base text-gray-500">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

        {/* Button */}
        <a href="/book-a-demo" className="mt-10 lg:mt-14">

          <button className="bg-blue-700 hover:bg-blue-800 transition text-white font-semibold rounded-lg px-8 sm:px-10 py-3">
            Book a Demo
          </button>

        </a>

        {/* Footer Text */}
        <p className="mt-6 text-center italic text-[#4D4A54] text-sm sm:text-base">
          Spend time hiring the right people, not interviewing everyone.
        </p>

      </div>

    </section>
  );
};

export default SairaTransform;