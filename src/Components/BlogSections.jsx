import React from "react";

const BlogSections = () => {
  const mainPost = {
    title:
      "Sourcebae vs SuperAnnotate (2026): AI Training Experts & Data Annotation Compared",
    desc:
      "The race to build smarter AI models is no longer just about algorithms — it’s about the humans behind the data.",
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
    <section className="max-w-6xl mx-auto px-4 py-10">

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10">

        {/* LEFT MAIN POST */}
        <div className="lg:col-span-2">

          <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer">

            {/* Image */}
            <img
              src={mainPost.image}
              alt={mainPost.title}
              className="w-full h-60 sm:h-72 object-cover"
            />

            <div className="p-4 sm:p-6">

              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {mainPost.categories.map((cat, i) => (
                  <span
                    key={i}
                    className="text-xs border px-3 py-1 rounded-full text-gray-600 bg-gray-50"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h2 className="mt-4 text-lg sm:text-2xl font-bold text-gray-900 leading-snug hover:text-blue-600 transition">
                {mainPost.title}
              </h2>

              {/* Description */}
              <p className="mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
                {mainPost.desc}
              </p>

              {/* Meta */}
              <div className="flex items-center gap-3 mt-4 text-xs sm:text-sm text-gray-500 flex-wrap">

                <img
                  src="https://secure.gravatar.com/avatar/?d=mp"
                  alt="author"
                  className="w-8 h-8 rounded-full"
                />

                <span>{mainPost.author}</span>
                <span>• {mainPost.date}</span>
                <span>• {mainPost.readTime}</span>

              </div>

            </div>
          </div>

        </div>

        {/* RIGHT SIDEBAR */}
        <div>

          <h3 className="text-lg font-semibold mb-4">Latest Blog</h3>

          <div className="space-y-5">

            {sidePosts.map((post, index) => (
              <div
                key={index}
                className="flex gap-4 pb-4 border-b last:border-none cursor-pointer hover:bg-gray-50 rounded-lg transition p-2"
              >

                {/* Image */}
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-md"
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
                  <h4 className="text-sm font-semibold text-gray-800 line-clamp-2 hover:text-blue-600 transition">
                    {post.title}
                  </h4>

                  {/* Meta */}
                  <div className="text-[11px] sm:text-xs text-gray-500 mt-1">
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