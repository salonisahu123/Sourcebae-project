import React, { useState } from "react";

const posts = [
  // same data (kept short here but you can keep all)
    {
    id: 1,
    title: "RLHF vs. RLAIF: Will AI Replace Its Own Teachers?",
    date: "Mar 20, 2026",
    image:"https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1774336765392.png",
    link: "#",
  },
  {
    id: 2,
    title: "Recruitment Marketing ROI: Measuring the Impact of Your Careers Content",
    date: "Mar 19, 2026",
    image:"https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1770631909617.png",
    link: "#",
  },
  {
    id: 3,
    title: "India-EU Free Trade Agreement: The Mother of All Deals",
    date: "Mar 19, 2026",
    image:"https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769591474373.png",
    link: "#",
  },
  {
    id: 4,
    title: "Non-Compete Agreements Are Dying: How to Protect Your GCC Talent Investments",
    date: "Mar 19, 2026",
    image:"https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769507751032.png",
    link: "#",
  },
  {
    id: 5,
    title: "Niche RPO: When Specialized Recruiters Beat Generalist Partners",
    date: "Mar 19, 2026",
    image:"https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769504376828.png",
    link: "#",
  },
  {
    id: 6,
    title: "Cybersecurity Talent Crisis: Why Security Roles Take 45% Longer to Fill?",
    date: "Mar 19, 2026",
    image:"https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769504474648.png",
    link: "#",
  },
  {
    id: 7,
    title: "The Modern Recruitment Tech Stack: 8 Tools Every TA Team Needs",
    date: "Mar 19, 2026",
    image:"https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769507554130.png",
    link: "#",
  },
  {
    id: 8,
    title: "Data Privacy in Recruitment: GDPR, DPDPA, and Candidate Data Protection",
    date: "Mar 19, 2026",
    image:
      "https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769507910217.png",
    link: "#",
  },
  {
    id: 9,
    title: "Workforce Planning with AI: Connecting Business Strategy to Hiring Plans",
    date: "Mar 19, 2026",
    image:
      "https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769508050031.png",
    link: "#",
  },
  {
    id: 10,
    title: "GCC Salary Benchmarking 2025: What Tech Talent Really Costs in Bangalore vs. Pune",
    date: "Mar 19, 2026",
    image:"https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769508832912.png",
    link: "#",
  },
   {
    id: 11,
    title: "How GCCs Are Converting Java Developers into AI Engineers",
    date: "Mar 19, 2026",
    image:
      "https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769508386560.png",
    link: "#",
  },
  {
    id: 12,
    title: "The Great Talent Reshuffle: Where Tech Workers Are Moving in 2025",
    date: "Mar 19, 2026",
    image:"https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769508484046.png",
    link: "#",
  },{
    id: 13,
    title: "Why 70% of Companies Are Switching from Full-Cycle to Modular Models",
    date: "Mar 19, 2026",
    image:
      "https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769508721453.png",
    link: "#",
  },{
    id: 14,
    title: "On-Demand RPO: The Rise of Pay-Per-Hire Recruitment Models",
    date: "Mar 19, 2026",
    image:
      "https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769508670628.png",
    link: "#",
  },
  {
    id: 15,
    title: "How to Train Your Team to Work with AI Tool",
    date: "Mar 19, 2026",
    image:
      "https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769508960890.png",
    link: "#",
  },{
    id: 16,
    title: "Time Zone Management Hacks for Remote Teams",
    date: "Mar 19, 2026",
    image:
      "https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769509103687.png",
    link: "#",
  },{
    id: 17,
    title: "The Cost of Hiring a Developer in 10 Countries",
    date: "Mar 19, 2026",
    image:
      "https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769509916234.png",
    link: "#",
  },{
    id: 18,
    title: "How to Find Top Talent in Tier-2 Cities: An In-Depth Guide",
    date: "Mar 19, 2026",
    image:
      "https://amzn-sourcebae-prod.s3.amazonaws.com/production/newsletter/image/png/1769509989479.png",
    link: "#",
  },
//   ...Array(26).fill(null).map((_, i) => ({
//     id: i + 1,
//     title: "Remote Labor Index: AI Automation of Remote Work Explained",
//     date: "Mar 19, 2026",
//     image:
//       "https://sourcebae.com/blog/wp-content/uploads/2026/03/Add-a-heading-49.webp",
    // link: "#",
//   })),
];

const BlogCard = ({ post }) => {
  return (
    // <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-30 mt-10  ">
    //   <img
    //     src={post.image}
    //     alt={post.title}
    //     className="w-full h-52 object-cover"
    //   />
    //     <div>
    //         <div>
    //             <img src="sb-gray-icon.da3a125f.svg" alt="" />
    //              <h1>SOURCEBAR</h1>
    //         </div>
    //         <div>
    //             <img src="Calendar.f48f8b1b.svg" alt="" />
    //             <h1>{post.date}</h1>
    //         </div>
            
    //     </div>

    //     <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
    //       {post.title}
    //     </h2>
    //   </div>
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 mt-10">
  
  {/* Image */}
  <img
    src={post.image}
    alt={post.title}
    className="w-full h-52 object-cover"
  />

  {/* Content */}
  <div className="p-4 flex flex-col gap-3">

    {/* Top Info */}
    <div className="flex items-center justify-between text-sm text-gray-500">

      {/* Source */}
      <a href="https://www.linkedin.com/pulse/rlhf-vs-rlaif-ai-replace-its-own-teachers-sourcebae-qcapc/">
      <div className="flex items-center gap-2">
        <img src="/sb-gray-icon.da3a125f.svg" alt="source" className="w-4 h-4" />
        <span className="font-medium">SOURCEBAE</span>
      </div>
      </a>

      {/* Date */}
      <a href="https://www.linkedin.com/pulse/rlhf-vs-rlaif-ai-replace-its-own-teachers-sourcebae-qcapc/">
      <div className="flex items-center gap-2">
        <img src="/Calendar.f48f8b1b.svg" alt="date" className="w-4 h-4" />
        <span>{post.date}</span>
      </div>
      </a>

    </div>

    {/* Title */}
    <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
      {post.title}
    </h2>

  </div>
</div>

  );
};

const NewsletterMultiDiv = () => {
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
        <div className="flex justify-center mt-10" >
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

export default NewsletterMultiDiv;
