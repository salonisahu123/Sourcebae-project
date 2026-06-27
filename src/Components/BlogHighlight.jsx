import React from "react";

const posts = [
  {
    title: "Homans vs Recooty: The Ultimate 2026 Comparison Guide?",
    image:
      "https://homans.ai/blog/wp-content/uploads/2026/02/Agile-Mindset-What-It-Is-Characteristics-How-to-Develop-It-2026-Guide-9.png",
    author: "Shubham Kumar",
    date: "February 9, 2026",
    link: "#",
  },
  {
    title:
      "Employee Reference Letter: Complete Guide with Templates & Examples (2026)",
    image:
      "https://homans.ai/blog/wp-content/uploads/2026/02/Agile-Mindset-What-It-Is-Characteristics-How-to-Develop-It-2026-Guide-7.webp",
    author: "Shubham Kumar",
    date: "February 9, 2026",
    link: "#",
  },
  {
    title:
      "Homans vs Greenhouse: Complete Comparison Guide for Recruiters (2026)",
    image:
      "https://homans.ai/blog/wp-content/uploads/2026/02/Agile-Mindset-What-It-Is-Characteristics-How-to-Develop-It-2026-Guide-5.png",
    author: "Shubham Kumar",
    date: "February 2, 2026",
    link: "#",
  },
];

const BlogHighlight = () => {
  return (
    <section className="w-full px-4 md:px-10 lg:px-55 py-30 ">
      
      {/* TOP HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-center  gap-6 mb-12">
        
        {/* LEFT TEXT */}
        <div className="flex flex-col items-start gap-4">
          
          {/* ICON TEXT */}
          <div className="flex items-center tracking-tight bg-blue-50 py-1 px-4 rounded-2xl font-semibold gap-2 text-lg text-blue-500">
            ⭐ <span>Explore Our Blog</span>
          </div>

          {/* HEADING */}
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold  leading-tight">
            Dive Into Tips And{" "}
            <span className="relative inline-block">
              <span className="relative text-blue-500 z-10">Insights</span>
              <span className="absolute left-0 bottom-1 w-full h-3 bg-yellow-300 -z-10 rounded-full"></span>
            </span>{" "}
            On AI Recruitment
          </h2>
        </div>

        {/* BUTTON */}
        <div>
          <a
            href="#"
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-gray-800 transition "
          >
            View More
          </a>
        </div>
      </div>

      {/* BLOG GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, index) => (
          // <div
          //   key={index}
          //   className="group rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
          // >
          //   {/* IMAGE */}
          //   <div className="overflow-hidden">
          //     <img
          //       src={post.image}
          //       alt={post.title}
          //       className="w-full h-[220px] object-cover group-hover:scale-105 transition duration-300"
          //     />
          //   </div>

          //   {/* CONTENT */}
          //   <div className="p-5 flex flex-col gap-3">
          //     <h3 className="text-lg font-semibold text-gray-900 leading-snug hover:text-violet-600 transition">
          //       {post.title}
          //     </h3>

          //     {/* META */}
          //     <div className="text-sm text-gray-500 flex gap-3">
          //       <span>{post.author}</span>
          //       <span>•</span>
          //       <span>{post.date}</span>
          //     </div>
          //   </div>
          // </div>
          <div
  key={index}
  className="group overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
>
  {/* Image */}
  <div className="relative overflow-hidden">
    <img
      src={post.image}
      alt={post.title}
className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"    />

    {/* Category */}
    <span className="absolute top-4 left-4 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
      {post.category}
    </span>
  </div>

  {/* Content */}
  <div className="flex flex-col gap-4 p-5">
    <h3 className="text-lg font-semibold leading-snug text-gray-900 transition-colors duration-300 group-hover:text-violet-600">
      {post.title}
    </h3>

    {/* Meta */}
    <div className="flex items-center gap-2 text-sm text-gray-500">
      <span>{post.author}</span>
      <span>•</span>
      <span>{post.date}</span>
    </div>

    {/* Read More */}
    <a
      href={post.link}
      className="mt-2 w-fit font-medium text-violet-600 transition hover:text-violet-800 hover:underline"
    >
      Read More →
    </a>
  </div>
</div>
        ))}
      </div>
    </section>
  );
};

export default BlogHighlight;