import React from "react";

const PricingCard = ({
  title,
  description,
  price,
  oldPrice,
  note,
  buttonText,
  buttonStyle,
  featuresTitle,
  features,
}) => {
  return (
    <article className="bg-white flex flex-col    rounded-3xl border border-neutral-200 py-11 px-8 max-w-[460px] w-full hover:border-violet-600 hover:bg-gradient-to-b from-[#f0ebff] via-[#f7f5ff] to-white transition">
      
      {/* Top */}
      <div className="">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="mt-2 text-sm text-gray-600">{description}</p>

        {/* Pricing */}
        <div className="mt-6 flex items-end gap-2 ">
          {oldPrice && (
            <span className="text-lg text-gray-400 line-through">
              {oldPrice}
            </span>
          )}
          <span className="text-4xl font-bold">{price}</span>
          {price !== "Custom" && (
            <span className="text-sm text-gray-500">/month</span>
          )}
        </div>

        {note && <p className="mt-2 text-xs text-black">{note}</p>}

        {/* Button */}
        <a href="/meet-schedule">
        <button
          className={`mt-6 w-full py-3 rounded-xl  font-bold text-white ${buttonStyle}`}
        >
          {buttonText}
        </button>
        </a>
      </div>

      {/* Features */}
      <div className="mt-8">
        <h3 className="font-medium">{featuresTitle}</h3>

        <ul className="mt-4 space-y-3 ">
          {features.map((item, index) => (
            <li key={index} className="flex gap-2">
              <span>✔️</span>
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs text-gray-500">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

const PricingSection = () => {
  const completeFeatures = [
    {
      title: "Role-based AI interviews",
      description: "Interviews tailored to job type, seniority, and core skills",
    },
    {
      title: "Adaptive questioning",
      description: "Follow-up questions based on candidate responses",
    },
    {
      title: "Technical, behavioral, and communication evaluation",
      description: "Structured assessment across all three dimensions",

    },
     {
      title: "Scenario and problem-based questions",
      description: "Real-world situations instead of theoretical prompts",
    },
    {
      title: "Custom interview questions",
      description: "Structured assessment across all three dimensions",
    },
    {
      title: "Flexible interview duration",
      description: "Set interview length based on role requirements",
    },
    {
      title: "Interview transcripts with key highlights",
      description: "Full conversation with important insights extracted",
    },
    {
    title: "In-depth AI report cards",
    description: "Detailed scoring, strengths, risks, and hiring signals",
  },
  {
    title: "Candidate scoring and shortlisting",
    description: "Clear pass, borderline, or reject recommendations",
  },
  {
    title: "On-demand interview links",
    description: "No scheduling or interviewer coordination required",
  },
  {
    title: "Automated candidate reminders",
    description: "Email and WhatsApp reminders to reduce drop-offs",
  },
  {
    title: "Hiring dashboard",
    description: "Role-wise and candidate-wise visibility",
  },
  {
    title: "Limited team access",
    description: "Review and decision support for hiring managers",
  }
  ];

  const enterpriseFeatures = [
    {
      title: "Custom evaluation setup",
      description: "Define your own scoring",
    },
    {
      title: "Multiple interview rounds",
      description: "Different stages hiring",
    },
    {
      title: "ATS integration",
      description: "Auto sync candidates",
    },
    {
      title: "API access",
      description: "Connect internal tools",
    },
    {
    title: "Consistent scoring at scale",
    description: "Same evaluation standards across teams and locations",
  },
  {
    title: "Compliance and audit records",
    description: "Clear records for reviews and audits",
  },
  {
    title: "Branded interview experience",
    description: "Your company name and branding throughout the interview",
  },
  {
    title: "Unlimited internal access",
    description: "Recruiters, managers, and leaders can all review interviews",
  },
  {
    title: "Hiring reports and insights",
    description: "Track hiring progress and interview quality",
  },
  {
    title: "Dedicated onboarding and support",
    description: "Help with setup and ongoing assistance",
  }
  ];

  return (
    <main className="w-full flex flex-col pb-15 items-center px-4  bg-gradient-to-b from-gray-100 to-white ">
      
      {/* Heading */}
      <section className="text-center max-w-4xl mt-10">
        <h1 className="text-5xl tracking-tight font-ivy-presto-headline1  font-semibold">
          Scale your hiring without scaling your costs
        </h1>
        <p className="mt-5 text-sm md:text-lg font-semibold text-gray-600">
          Choose a ready-to-go plan or customize for your team—pay only for what you need.
        </p>
      </section>

      {/* Cards */}
      <section className="flex flex-wrap justify-center gap-6 mt-15 w-full max-w-6xl">
        
        <PricingCard
          title="Complete Plan"
          description="For teams replacing first-round interviews"
          price="$49"
          oldPrice="$99"
          note="Save 50% first month, then $99/month"
          buttonText="Get started now"
          buttonStyle="bg-violet-600 hover:bg-violet-700"
          featuresTitle="Features included"
          features={completeFeatures}
        />

        <PricingCard
          title="Enterprise"
          description="For companies hiring at scale"
          price="Custom"
          note="As low as $2 per interview"
          buttonText="Book a demo"
          buttonStyle="bg-black hover:bg-gray-800"
          featuresTitle="Everything in Complete, plus"
          features={enterpriseFeatures}
        />
      </section>
    </main>
  );
};

export default PricingSection;