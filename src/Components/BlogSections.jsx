import React from "react";

const BlogSections = () => {
  const mainPost = {
    title:
      "Sourcebae vs SuperAnnotate (2026): AI Training Experts & Data Annotation Compared",
    desc:
      "The race to build smarter AI models is no longer just about algorithms it’s about the humans behind the data.",
    image:
      "https://sourcebae.com/blog/wp-content/uploads/2026/03/Add-a-heading-77.png",
    categories: ["All", "Comparison pages"],
    author: "Shubham Kumar",
    date: "Mar 27, 2026",
    readTime: "10 Min Read",
  };

  const sidePosts = [
    {
      title: "Sourcebae vs Labelbox: RLHF Data Labeling Compared (2026)",
      image:
        "https://sourcebae.com/blog/wp-content/uploads/2026/03/Add-a-heading-76.png",
      categories: ["All", "Comparison pages"],
      author: "Shubham Kumar",
      date: "Mar 27, 2026",
      readTime: "15 Min Read",
    },
    {
      title:
        "Sourcebae vs Appen: Which AI Data & Talent Partner Is Right for You?",
      image:
        "https://sourcebae.com/blog/wp-content/uploads/2026/03/Add-a-heading-75.png",
      categories: ["All", "Comparison pages"],
      author: "Shubham Kumar",
      date: "Mar 27, 2026",
      readTime: "11 Min Read",
    },
    {
      title: "Multi-Agent LLM Systems: Frameworks, Architecture & Examples",
      image:
        "https://sourcebae.com/blog/wp-content/uploads/2026/03/Add-a-heading-51.webp",
      categories: ["AI", "AI market insights"],
      author: "Shubham Kumar",
      date: "Mar 20, 2026",
      readTime: "13 Min Read",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 pb-10">
      
      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT - MAIN BLOG */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg overflow-hidden">

            {/* Image */}
            <img
              src={mainPost.image}
              alt=""
              className="w-full h-56 sm:h-72 object-cover rounded-md"
            />

            {/* Categories */}
            <div className="flex flex-wrap gap-2 mt-4">
              {mainPost.categories.map((cat, i) => (
                <span
                  key={i}
                  className="text-xs border px-3 py-1 rounded-full text-gray-600"
                >
                  {cat}
                </span>
              ))}
            </div>

            {/* Title */}
            <h2 className="mt-4 text-xl sm:text-2xl font-bold text-gray-900">
              {mainPost.title}
            </h2>

            {/* Description */}
            <p className="mt-3 text-gray-600 text-sm sm:text-base">
              {mainPost.desc}
            </p>

            {/* Author Info */}
            <div className="flex items-center gap-3 mt-4 text-sm text-gray-500">
              <img
                src="https://secure.gravatar.com/avatar/?d=mp"
                alt=""
                className="w-8 h-8 rounded-full"
              />
              <span>{mainPost.author}</span>
              <span>• {mainPost.date}</span>
              <span>• {mainPost.readTime}</span>
            </div>

          </div>
        </div>

        {/* RIGHT - SIDEBAR */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Latest Blog</h3>

          <div className="space-y-6">
            {sidePosts.map((post, index) => (
              <div
                key={index}
                className="flex gap-4 border-b pb-4 last:border-none"
              >
                {/* Image */}
                <img
                  src={post.image}
                  alt=""
                  className="w-24 h-24 object-cover rounded-md"
                />

                {/* Content */}
                <div className="flex flex-col justify-between">
                  
                  {/* Categories */}
                  <div className="flex flex-wrap gap-1 mb-1">
                    {post.categories.map((cat, i) => (
                      <span
                        key={i}
                        className="text-[10px] border px-2 py-[2px] rounded-full text-gray-500"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h4 className="text-sm font-semibold text-gray-800 line-clamp-2">
                    {post.title}
                  </h4>

                  {/* Meta */}
                  <div className="text-xs text-gray-500 mt-1">
                    {post.author} • {post.date} • {post.readTime}
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default BlogSections;