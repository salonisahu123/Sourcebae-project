import React, { useState } from "react";

const posts = [
    // page-1
 {
    title: "Homans vs Recooty: The Ultimate 2026 Comparison Guide?",
    image: "/imagepage1-1.png",
    category: "AI Recruiter comparison",
    date: "February 9, 2026",
    link: "/",
  },
  {
    title: "Employee Reference Letter: Complete Guide with Templates & Examples (2026)",
    image: "/imagepage1-2.webp",
    category: "AI Workforce",
    date: "February 9, 2026",
    link: "/",
  },
  {
    title:
      "Homans vs Greenhouse: Complete Comparison Guide for Recruiters (2026)",
    image: "/imagepage1-3.png",
    category: "AI Recruiter comparison",
    date: "February 2, 2026",
    link: "/",
  },
  {
    title:
      "What Is an ATS? 2026 Guide to Applicant Tracking Systems?",
    image: "/imagepage1-4.webp",
    category: "AI Workforce",
    date: "February 2, 2026",
    link: "/",
  },
  {
    title:"The Future of Recruitment: Complete Guide to Hiring Trends 2026-2027",
    image: "/imagepage1-5.png",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title: "What Is an AI Hiring Agents and Why It Matters in 2026",
    image: "/imagepage1-6.png",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:
      "15+ Best AI Recruiting Tools (2026): Reviews, Pricing & ROI Guide",
    image: "/imagepage1-7.png",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:
      "What Is Talent Automation? A Beginners Guide for HR Teams",
    image: "/imagepage1-8.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:
      "Homans vs Workable: Complete Comparison & Pricing Guide for 2026",
    image: "/imagepage1-9.png",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:
      "Agile Mindset: What It Is, Characteristics & How to Develop It (2026 Guide)",
    image: "/imagepage1-10.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },

    // page-2
  {
    title: "AI in Human Resources: A Beginner’s Guide",
    image: "/image1.png",
    category: "AI Recruiter comparison",
    date: "February 9, 2026",
    link: "/",
  },
  {
    title: "What Is an AI Interviewer? Everything You Need to Know",
    image: "/image2.png",
    category: "AI Workforce",
    date: "February 9, 2026",
    link: "/",
  },
  {
    title:
      "How AI Is Changing Recruitment in 2026 Real Trends, Stats & Examples",
    image: "/image3.png",
    category: "AI Recruiter comparison",
    date: "February 2, 2026",
    link: "/",
  },
  {
    title:
      "Homans vs CloudHire (2026): Pricing, Features & Best AI Recruiter Compared",
    image: "/image4.webp",
    category: "AI Workforce",
    date: "February 2, 2026",
    link: "/",
  },
  {
    title:
      "On-Demand Interviews: The Complete 2026 Guide for Recruiters & Candidates",
    image: "/image5.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title: "AI Workforce Agents: The Future of Work Has Arrived",
    image: "/image6.png",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:
      "Homans AI vs Ribbon AI: I Tested Both AI Recruiters (Real Data 2026)",
    image: "/image7.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:
      "STAR Method Interview Questions: 20+ Examples & Answers (2026)",
    image: "/image8.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:
      "Homans AI vs Gem (2026): AI Recruiter vs Recruiting CRM Compared",
    image: "/image9.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:
      "Homans AI vs Micro1 AI: Which AI Recruiter Is Better in 2026?",
    image: "/image10.png",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },

      // page-3
  {
    title: "Homans.ai vs Humanly.io: The Complete AI Recruiter Comparison Guide",
    image: "/imagepage3-1.png",
    category: "AI Recruiter comparison",
    date: "February 9, 2026",
    link: "/",
  },
  {
    title: "Homans vs SeekOut: Which AI Hiring Platform Is Better in 2026",
    image: "/imagepage3-2.webp",
    category: "AI Workforce",
    date: "February 9, 2026",
    link: "/",
  },
  {
    title:
      "Homans.ai vs Goodspace.ai: The AI-Driven Recruitment Showdown",
    image: "/imagepage3-3.webp",
    category: "AI Recruiter comparison",
    date: "February 2, 2026",
    link: "/",
  },
  {
    title:
      "Homans.ai vs HireVue Use Cases Comparison 2026",
    image: "/imagepage3-4.webp",
    category: "AI Workforce",
    date: "February 2, 2026",
    link: "/",
  },
  {
    title:
      "Homans.ai vs HireVue: Pricing Comparison 2025",
    image: "/imagepage3-5.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title: "Homans.ai vs HireVue: Key Feature Comparison 2026",
    image: "/imagepage3-6.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:
    "Homans.ai vs HireVue: The Ultimate 2025 Comparison Guide",
    image: "/imagepage3-7.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:"Homans.ai vs Eightfold.ai Use cases comparison in 2026",
    image: "/imagepage3-8.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:"Homans.ai vs Eightfold.ai Pricing comparison",
    image: "/imagepage3-9.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:"Homans.ai vs Eightfold.ai Full Feature Comparison",
    image: "/imagepage3-10.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },

    // page-4
  {
    title: "AI in Recruitment 2025: Future of Hiring Explained",
    image: "/imagepage4-1.webp",
    category: "AI Recruiter comparison",
    date: "February 9, 2026",
    link: "/",
  },
  {
    title: "Top 10 Paradox.ai Alternatives for AI Recruiting in 2025",
    image: "/imagepage4-2.webp",
    category: "AI Workforce",
    date: "February 9, 2026",
    link: "/",
  },
  {
    title:
      "Homans.ai vs Paradox: Compliance & Security Compared 2025",
    image: "/imagepage4-3.webp",
    category: "AI Recruiter comparison",
    date: "February 2, 2026",
    link: "/",
  },
  {
    title:
      "Homans.ai vs Paradox: Automation & Integrations 2026 Guide",
    image: "/imagepage4-4.webp",
    category: "AI Workforce",
    date: "February 2, 2026",
    link: "/",
  },
  {
    title:
      "Homans.ai vs Paradox Speed & Accuracy: Performance Analysis 2025",
    image: "/imagepage4-5.png",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title: "Homans.ai vs Paradox Features: AI Recruitment Comparison 2025",
    image: "/imagepage4-6.png",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:
    "Homans.ai vs Paradox Pricing: Cost & ROI Comparison 2025",
    image: "/imagepage4-7.png",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:"Homans.ai vs Eightfold.ai Use cases comparison in 2026",
    image: "/imagepage4-1.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:"Homans.ai vs Eightfold.ai Pricing comparison",
    image: "/imagepage4-2.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
  {
    title:"Homans.ai vs Eightfold.ai Full Feature Comparison",
    image: "/imagepage4-3.webp",
    category: "AI Workforce",
    date: "January 30, 2026",
    link: "/",
  },
];

const BlogSection = () => {
  const POSTS_PER_PAGE = 10;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const selectedPosts = posts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

return (
  <section className="w-full px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 py-12 md:py-16">

    {/* Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {selectedPosts.map((post, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          {/* Image */}
          <div className="relative overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="h-52 w-full object-cover transition-transform duration-300 hover:scale-105"
            />

            <span className="absolute left-4 top-4 rounded-full bg-black/80 px-3 py-1 text-xs font-medium text-white">
              {post.category}
            </span>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-4 p-5">
            <h3 className="line-clamp-2 text-lg font-semibold leading-7 text-gray-900">
              {post.title}
            </h3>

            <a
              href={post.link}
              className="w-fit text-sm font-semibold text-violet-600 transition hover:text-violet-800 hover:underline"
            >
              Read More →
            </a>

            <span className="border-t border-gray-200 pt-3 text-xs text-gray-500">
              {post.date}
            </span>
          </div>
        </div>
      ))}
    </div>

    {/* Pagination */}
    <div className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
        <button
          key={num}
          onClick={() => setCurrentPage(num)}
          className={`min-w-[42px] rounded-lg border px-4 py-2 text-sm font-medium transition ${
            currentPage === num
              ? "border-black bg-black text-white"
              : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          {num}
        </button>
      ))}
    </div>

  </section>
);
};

export default BlogSection;