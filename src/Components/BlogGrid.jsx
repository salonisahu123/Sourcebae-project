import React, { useState } from "react";

const posts = [
  // same data (kept short here but you can keep all)
    {
    id: 1,
    title: "35 Best Data Labeling Tools in 2026 | Ultimate Buyer’s Guide",
    category: "All",
    excerpt:
      "Introduction: Artificial intelligence is only as good as the data it learns from. Behind every breakthrough in computer vision, NLP,",
    author: "Shubham Kumar",
    date: "Mar 20, 2026",
    readTime: "41 Min Read",
    image:
      "https://sourcebae.com/blog/wp-content/uploads/2026/03/Add-a-heading-50.webp",
    link: "#",
  },
  {
    id: 2,
    title: "Remote Labor Index: AI Automation of Remote Work Explained",
    category: "AI Market Insights",
    excerpt:"Artificial intelligence is advancing at an extraordinary pace. Every week brings new model releases, record-breaking benchmark scores, and bold claims",
    author: "Shubham Kumar",
    date: "Mar 19, 2026",
    readTime: "15 Min Read",
    image:
      "https://sourcebae.com/blog/wp-content/uploads/2026/03/Add-a-heading-49.webp",
    link: "#",
  },
  {
    id: 3,
    title: "Data Labeling & Annotation: The Complete Expert Guide (2026)",
    category: "AI",
    excerpt:"Introduction Machine learning and artificial intelligence are only as good as the data they are trained on. Behind every state-of-the-art",
    author: "Shubham Kumar",
    date: "Mar 19, 2026",
    readTime: "32 Min Read",
    image:
      "https://sourcebae.com/blog/wp-content/uploads/2026/03/Add-a-heading-48.webp",
    link: "#",
  },
  {
    id: 4,
    title: "Governing the Future: How the U.S. Can Lead the Next Phase AI",
    category: "AI",
    excerpt:"Introduction Artificial intelligence has arrived not in the speculative, science-fiction sense, but in the very real, very consequential sense that",
    author: "Shubham Kumar",
    date: "Mar 11, 2026",
    readTime: "12 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2026/03/Human-Data-Market-to-Hit-1-TrillionYear-Heres-Why-It-Matters-2.png",
    link: "#",
  },
  {
    id: 5,
    title: "The $5.7 Billion Data Annotation Industry Fueling the AI Economy",
    category: "AI",
    excerpt:"Every time you interact with ChatGPT, Claude, Gemini, or any modern AI assistant, you’re experiencing the output of millions of",
    author: "Shubham Kumar",
    date: "Mar 11, 2026",
    readTime: "13 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2026/03/Human-Data-Market-to-Hit-1-TrillionYear-Heres-Why-It-Matters-1.webp",
    link: "#",
  },
  {
    id: 6,
    title: "Human Data Market to Hit $1 Trillion/Year Here’s Why It Matters",
    category: "AI",
    excerpt:"Introduction This is not a short-term prediction. It is a structural claim about where the global economy is converging and",
    author: "Shubham Kumar",
    date: "Mar 11, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2026/03/Human-Data-Market-to-Hit-1-TrillionYear-Heres-Why-It-Matters.png",
    link: "#",
  },
  {
    id: 7,
    title: "401 vs 403: Understanding HTTP Status Codes – Complete Guide",
    category: "AI",
    excerpt:"Quick Answer: 401 Unauthorized requires authentication (login needed), while 403 Forbidden means you’re authenticated but lack permission. Understanding 401 vs",
    author: "Shubham Kumar",
    date: "Feb 11, 2026",
    readTime: "10 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/02/Add-a-heading-2025-03-10T171618.856.webp",
    link: "#",
  },
  {
    id: 8,
    title: "JSON vs GSON: Latest Version 2.11.0 Guide (2026) – Differences Explained",
    category: "AI",
    excerpt:"Quick Answer: GSON Latest Version & Setup Current Stable Version: 2.11.0 (Latest as of 2024)Previous Version: 2.10.1Maintained By: Google (Open",
    author: "Shubham Kumar",
    date: "Feb 11, 2026",
    readTime: "12 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/03/Add-a-subheading-9.webp",
    link: "#",
  },
  {
    id: 9,
    title: "How to Force Git Pull to Overwrite Local Files [2026 Guide]",
    category: "AI",
    excerpt:"Quick Answer To force Git pull and overwrite local changes: bash This discards all local changes and makes your branch",
    author: "Shubham Kumar",
    date: "Mar 19, 2026",
    readTime: "8 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/01/Bulk-1-Add-a-heading-8.jpg",
    link: "#",
  },
  {
    id: 10,
    title: "The Cost of Poor Onboarding in India’s IT and Staffing Industry (2026 insights)",
    category: "AI",
    excerpt:"Introduction Picture this: A talented software engineer joins your IT company with excitement and big dreams. Fast forward 45 days,",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2026/02/Agile-Mindset-What-It-Is-Characteristics-How-to-Develop-It-2026-Guide-10.webp",
    link: "#",
  },
   {
    id: 11,
    title: "How to Stop Laravel Deprecated Messages (Quick Fix 2026)",
    category: "AI",
    excerpt:"Deprecated messages slowing your Laravel app? Learn 3 proven methods to disable deprecated warnings in Laravel. Includes config/app.php setup, testing",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/01/Add-a-heading-2025-02-06T162650.447.jpg",
    link: "#",
  },
  {
    id: 12,
    title: "15+ Onboarding Mistakes Costing You $100K Per Employee 2026 Guide",
    category: "AI",
    excerpt:"Companies lose billions of dollars every year because of mistakes made during onboarding. Twenty percent of new workers leave within",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/12/Add-a-heading-37.webp",
    link: "#",
  },{
    id: 13,
    title: "30-60-90 Day Onboarding Plan for Developers in Indian Companies",
    category: "AI",
    excerpt:"Introduction You’ve hired a smart developer from a tier-2 college strong fundamentals, eager to learn, and importantly, more cost-effective than",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "10 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2026/01/Add-a-heading-43.png",
    link: "#",
  },{
    id: 14,
    title: "How European Companies Onboard Global Tech Talent: A 2026 Framework",
    category: "AI",
    excerpt:"Introduction What global tech talent onboarding means for European companies Global tech talent onboarding is the detailed process of bringing",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "17 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/12/Add-a-heading-24.webp",
    link: "#",
  },
  {
    id: 15,
    title: "Employee Onboarding in 2026: The Ultimate Framework for Indian Companies",
    category: "AI",
    excerpt:"The training for new hires goes beyond just handling paperwork nowadays. As soon as you welcome a new employee to",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "11 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/12/Add-a-heading-22.webp",
    link: "#",
  },{
    id: 16,
    title: "Scaling Your AI Training Team: When & How to Expand | 2026",
    category: "AI",
    excerpt:"The success of your AI initiatives hinges on one critical factor that’s often overlooked: the quality and scale of your",
    author: "Shubham Kumar",
    date: "Dec 10, 2026",
    readTime: "13 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/12/Add-a-heading-21.webp",
    link: "#",
  },{
    id: 17,
    title: "Hiring AI Trainers in India: Cost, Quality & Time-to-Onboard",
    category: "AI",
    excerpt:"The global AI industry is experiencing unprecedented growth, and with it comes an insatiable demand for specialized talent. Among the",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/12/Add-a-heading-19.webp",
    link: "#",
  },{
    id: 18,
    title: "AI in Fintech: Why Human Trainers Are Still Critical for Model Fine-Tuning",
    category: "AI",
    excerpt:"The financial services industry stands at a transformative crossroads where artificial intelligence meets human expertise. As AI in fintech market",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/12/Add-a-heading-18.webp",
    link: "#",
  },{
    id: 19,
    title: "Checklist Before Hiring a Human Trainer for Your LLM (Full Guide)",
    category: "AI",
    excerpt:"Hiring a human trainer for LLM is one of the most important decisions when building an AI product. An LLM",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/12/Add-a-heading-17.webp",
    link: "#",
  },{
    id: 20,
    title:"How Much Does RPO Cost? Full Pricing Breakdown for 2026",
    category: "AI",
    excerpt:"Recruitment Process Outsourcing (RPO) is when a company gives some or all of its hiring process to a specialized service",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/11/Add-a-heading-16.webp",
    link: "#",
  },{
    id: 21,
    title: "How Human Data Experts Improve AI Model Accuracy and Reduce Bias",
    category: "AI",
    excerpt:"Introduction As AI becomes the foundation of modern applications healthcare diagnostics, recruitment, finance, e-commerce, autonomous systems organizations are now asking",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/11/Add-a-heading-15.webp",
    link: "#",
  },{
    id: 22,
    title: "In-house vs Outsourced Human Data Experts: Which is Right for Your AI Project?",
    category: "AI",
    excerpt:"Introduction Artificial intelligence doesn’t build itself. Behind every sophisticated AI model lies thousands of hours of meticulous human work—data annotation,",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/11/Add-a-heading-13.webp",
    link: "#",
  },{
    id: 23,
    title: "Healthcare LLMs: Role of Human Data Experts for Medical Domain Training",
    category: "AI",
    excerpt:"The next big shift in healthcare will not come from hospitals or insurance companies.It will come from healthcare LLMs, medical",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/11/Add-a-heading-12.png",
    link: "#",
  },{
    id: 24,
    title: "What is a Human-in-the-Loop Trainer for LLMs?",
    category: "AI",
    excerpt:"In the rapidly evolving landscape of artificial intelligence, Large Language Models (LLMs) have transformed how we interact with technology. But",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/11/Add-a-heading-11.png",
    link: "#",
  },{
    id: 25,
    title: "Top 8 Toptal Alternatives for Your Remote Hiring Needs",
    category: "AI",
    excerpt:"Premium platforms like Toptal have high prices and long screening processes, which can make it hard to find the right",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/11/Add-a-heading-10.webp",
    link: "#",
  },{
    id: 26,
    title: "https://sourcebae.com/blog/wp-content/uploads/2025/11/Add-a-heading-34.png",
    category: "AI",
    excerpt:"Recruitment Process Outsourcing(RPO) offers a strategic solution for companies seeking to scale hiring without overburdening their internal teams. However, on",
    author: "Shubham Kumar",
    date: "Feb 6, 2026",
    readTime: "15 Min Read",
    image:"https://sourcebae.com/blog/wp-content/uploads/2025/11/Add-a-heading-34.png",
    link: "#",
  },
  ...Array(26).fill(null).map((_, i) => ({
    id: i + 1,
    title: `Sample Blog Title ${i + 1}`,
    category: "AI",
    excerpt: "This is sample excerpt for blog post...",
    author: "Shubham Kumar",
    date: "Mar 2026",
    readTime: "10 Min Read",
    image: "https://sourcebae.com/blog/wp-content/uploads/2026/03/Add-a-heading-50.webp",
    link: "#",
  })),
];

const BlogCard = ({ post }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-52 object-cover"
      />

      <div className="p-5 flex flex-col gap-3">
        <span className="text-sm text-blue-500 font-medium">
          {post.category}
        </span>

        <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
          {post.title}
        </h2>

        <p className="text-gray-600 text-sm line-clamp-3">
          {post.excerpt}
        </p>

        <div className="flex justify-between items-center text-xs text-gray-500 pt-2">
          <span>{post.author}</span>
          <span>{post.date}</span>
        </div>

        <span className="text-xs text-gray-400">{post.readTime}</span>
      </div>
    </div>
  );
};

const BlogGrid = () => {
  const [visibleCount, setVisibleCount] = useState(9); // initially 6 cards

  const loadMore = () => {
    setVisibleCount((prev) => prev + 3); // har click par 3 aur show
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.slice(0, visibleCount).map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      {/* Load More Button */}
      {visibleCount < posts.length && (
        <div className="flex justify-center mt-10">
          <button
            onClick={loadMore}
            className="bg-gray-100 border border-gray-400 text-black px-6 py-3 rounded-xl"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogGrid;
