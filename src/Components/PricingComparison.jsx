import React from "react";

const plans = [
  {
    name: "Complete Plan",
    price: "$49",
    oldPrice: "$99",
    duration: "/month",
    button: "Try AI interviews free",
    highlight: true,
  },
  {
    name: "Enterprise Plan",
    price: "Custom",
    oldPrice: "",
    duration: "",
    button: "Talk to our hiring expert",
    highlight: false,
  },
];

const sections = [
  {
    title: "Branding",
    features: [
      { name: "Custom branding on reports", values: [false, true] },
      { name: "Custom email domain", values: [false, true] },
      { name: "Custom subdomain", values: [false, true] },
    ],
  },
  {
    title: "Interview Features",
    features: [
      { name: "Custom interview & questions", values: [false, true] },
      { name: "Custom interview time", values: [false, true] },
      { name: "JD + resume match score", values: [true, true] },
      { name: "Video recordings", values: [false, true] },
      { name: "Transcript & snapshots", values: [true, true] },
      { name: "Job posting", values: [true, true] },
      { name: "Bulk import", values: [true, true] },
      { name: "Candidate tracking & pipeline", values: [true, true] },
      { name: "Interview scheduling", values: [true, true] },
    ],
  },

  {
    title: "Candidate Engagement",
    features: [
      { name: "WhatsApp Reminders", values: [true, true] },
      { name: "Email reminders", values: [true, true] },
      { name: "Email bulk invites", values: [true, true] },
      { name: "Email re-invitation", values: [true, true] },
    ],
  },

  {
    title: "Interview Rounds",
    features: [
      { name: "Conversational AI interview", values: [true, true] },
      { name: "Soft skills assessment", values: [true, true] },
      { name: "Tech & coding assessment", values: [true, true] },
    ],
  },
  {
    title: "AI-Generated Report Cards Includes",
    features: [
        { name: "Skill set wise scoring", values: [true, true] },
        { name: "Soft skills scores", values: [true, true] },
        { name: "Tech & Coding Assessment Scores", values: [true, true] },
        { name: "Communication scores", values: [true, true] },
        { name: "Proctoring score", values: [true, true] },
        { name: "Overall rating & summary", values: [true, true] },
    ],
  },
  {
    title: "Cheat-Proof AI Proctoring",
    features: [
        { name: "Cheat-proof AI proctoring", values: [false, true] },
        { name: "Face recognition", values: [false, true] },
        { name: "Voice recognition", values: [false, true] },
        { name: "Facial expression & eye movement analysis", values: [false, true] },
        { name: "Screen switching detection", values: [true, true] },
    ],
  },
  {
    title: "Additional  ",
    features: [
        { name: "Support (Email Only)", values: ["Email Only", "Dedicated Account Manager"] },
        { name: "Staff access", values: ["3 staff access", "Unlimited"] },
        { name: "Usage reports", values: [true, true] },
        { name: "API access", values: [false, true] },
    ],
  },
];

const CheckIcon = () => <span className="text-blue-800 bg-blue-100 rounded-full p-2 inline-flex justify-center items-center">✔</span>;
const CrossIcon = () => <span className="text-pink-500 bg-pink-100 rounded-full p-2 inline-flex justify-center items-center">✖</span>;

const PricingComparison = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 ">
      
      {/* Header */}
      <h2 className="text-3xl font-bold text-center mb-10">
        Detailed Feature Comparison
      </h2>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10  p-5 border border-gray-200 rounded-3xl  items-center ">
        
        {/* Left Empty (for alignment) */}
        <div>
          <h1 className="text-3xl tracking-tight font-bold font-FontABC mb-3 ">Replace first-round <br />
          of Screening in minutes</h1>
          
        <p className="text-[12px] font-normal">14-day free trial. No credit card required</p>
        </div>

        {plans.map((plan, i) => (
          <div
            key={i}
            className={` rounded-xl p-5 text-center`}
          >
            <h3 className="font-bold text-lg">{plan.name}</h3>

            <div className="mt-3">
              {plan.oldPrice && (
                <span className="line-through text-gray-400 mr-2">
                  {plan.oldPrice}
                </span>
              )}
              <span className="text-2xl font-bold">{plan.price}</span>
              <span className="text-sm ml-1">{plan.duration}</span>
            </div>

            <button
              className={`mt-4 w-full py-2 rounded-lg font-semibold ${
                plan.highlight
                  ? "bg-violet-600 text-white"
                  : "bg-black text-white"
              }`}
            >
              {plan.button}
            </button>
          </div>
        ))}
      </div>

      {/* Sections */}
      {sections.map((section, idx) => (
        <div key={idx} className="mb-10">
          
          <h3 className="text-2xl font-semibold mb-4">{section.title}</h3>

          <div className="space-y-3">
            {section.features.map((feature, i) => (
              <div
                key={i}
                className="grid grid-cols-3 items-center border border-gray-200 rounded-3xl py-6 px-6  bg-white"
              >
                {/* Feature Name */}
                <span className="font-medium text-sm tracking-wide">{feature.name}</span>

                {/* Plan Values */}
                {feature.values.map((val, index) => (
                  <div key={index} className="text-center text-[8px] ">
                    {val ? <CheckIcon  /> : <CrossIcon />}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PricingComparison;