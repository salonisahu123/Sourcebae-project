

const SairaPerfectHiringPartner = () => {
  const features = [
    {
      title: "Automate interviews",
      desc: "Run real, role-based interviews automatically, with smart follow-ups and consistent evaluation.",
      img: "/sairaHiringImage.svg",
      bgColor: "bg-red-50"
    },
    {
      title: "Consistent evaluation",
      desc: "Candidates are assessed consistently using predefined role criteria.",
      img: "/sairaHiringImage2.svg",
      bgColor: "bg-blue-50"
    },
    {
      title: "Real-time candidate report cards",
      desc: "Get instant reports after each interview, including technical scores, soft skills, behavioural analysis, and transcripts.",
      img: "/sairaHiringImage3.webp",
      bgColor: "bg-green-50"
    },
    {
      title: "Facial & voice recognition for proctoring",
      desc: "Saira ensures the integrity of each interview by verifying the candidate’s identity.",
      img: "/sairaHiringImage4.webp",
      bgColor: "bg-yellow-50"
    },
    {
      title: "Tailored questioning by role",
      desc: "Questions adapt to each role and experience level.",
      img: "/sairaHiringImage5.webp",
      bgColor: "bg-purple-50"
    },
    {
      title: "Scales with your hiring needs",
      desc: "Interview candidates anytime, at any volume.",
      img: "/sairaHiringImage6.webp",
      bgColor: "bg-pink-50"
    }
  ]
  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">

      <div className="max-w-7xl mx-auto flex flex-col items-center">

        {/* Heading */}
        <h1 className="text-center font-ivy-presto-headline1 font-semibold tracking-tight leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-10">
          Why Saira is your perfect hiring partner
        </h1>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 w-full">

          {features.map((item, index) => (
            <div
              key={index}
              className={`${item.bgColor} rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between`}
            >
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold mb-3">
                  {item.title}
                </h2>

                <p className="text-gray-700 text-base leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              {item.img && (
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-auto object-contain rounded-xl"
                />
              )}
            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default SairaPerfectHiringPartner;