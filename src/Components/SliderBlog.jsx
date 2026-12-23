

import React, { useState, useEffect } from 'react'
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";

const SliderBlog = () => {

  const post = [
     {
      id: 1,
      title: "How to Edit javascript in chrome Tools?",
      category: "AI",
      excerpt: "As the digital Quick Answer: GSON Latest Version & Setup Current Stable Version: 2.11.0 (Latest as of 2024)Previous Version",
      author: "Priyanshu Pathak",
      date: "Aug 22, 2026",
      readTime: "15 Min Read",
      image: "https://sourcebae.com/blog/wp-content/uploads/2023/08/Add-a-heading-5.png",
    },
    {
      id: 2,
      title: "How To Save Inspect Element Changes Permanent | Html Tutorial",
      category: "AI",
      excerpt: "Every time you interact with ChatGPT, Claude, Gemini, or any modern AI assistant, you’re experiencing the output of millions of",
      author: "Munjahid AQ",
      date: "Apr 16, 2026",
      readTime: "6 Min Read",
      image: "https://sourcebae.com/blog/wp-content/uploads/2025/04/Add-a-subheading-22-1-1024x512.webp",
    },
    {
      id: 3,
      title: "Fultter Clean Chache: Fix Buld Errors in 3 Minutes [2026 Guide]",
      category: "AI",
      excerpt: "Artificial intelligence is advancing at an extraordinary pace. Every week brings new model releases, record-breaking benchmark scores, and bold claims",
      author: "Mujahid AQ",
      date: "Aug 21, 2023",
      readTime: "15 Min Read",
      image: "https://sourcebae.com/blog/wp-content/uploads/2023/08/24-2048x1152.png",
    },
    {
      id: 3,
      title: "What is the Process for Updating a Git Tag?",
      category: "AI",
      excerpt: "Updating a Git Tag: A Step-by-Step Guide In the fast-paced world of software development. managing and tracking changes is crucial.",
      author: "Mujahid AQ",
      date: "Sep 11, 2023",
      readTime: "6 Min Read",
      image: "https://sourcebae.com/blog/wp-content/uploads/2023/09/Add-a-heading-17.jpg",
    },
  ];

  // Clone slides
  const slides = [post[post.length - 1], ...post, post[0]];

  const [currentIndex, setCurrentIndex] = useState(1);
  const [transition, setTransition] = useState(true);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => prev - 1);
  };

  // Handle infinite jump
  useEffect(() => {
    if (currentIndex === slides.length - 1) {
      setTimeout(() => {
        setTransition(false);
        setCurrentIndex(1);
      }, 500);
    }

    if (currentIndex === 0) {
      setTimeout(() => {
        setTransition(false);
        setCurrentIndex(slides.length - 2);
      }, 500);
    }
  }, [currentIndex]);

  // Re-enable transition
  useEffect(() => {
    if (!transition) {
      setTimeout(() => setTransition(true), 50);
    }
  }, [transition]);

  return (
    <div className='w-full flex justify-center items-center'>
      <div className='max-w-7xl w-full p-6'>

        {/* Header */}
        <div className='flex justify-between mb-6'>
          <h1 className='text-3xl font-bold'>Most Popular</h1>

          <div className='flex gap-3 text-2xl'>
            <button onClick={prevSlide} className='border p-2 rounded-full'>
              <MdKeyboardArrowLeft />
            </button>
            <button onClick={nextSlide} className='border p-2 rounded-full'>
              <MdKeyboardArrowRight />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="overflow-hidden">
          <div
            className={`flex gap-6 ${transition ? "transition-transform duration-500" : ""}`}
            style={{
              transform: `translateX(-${currentIndex * 424}px)`
            }}
          >
            {slides.map((item, index) => (
              <div key={index} className="w-[280px] sm:w-[360px] md:w-[400px] shrink-0 bg-white rounded-xl shadow overflow-hidden">
                <img src={item.image} className="w-full h-52 object-cover" />
                <div className="p-5 flex flex-col gap-3">
                  <span className="text-sm text-blue-500">{item.category}</span>
                   <h2 className="text-lg font-semibold">{item.title}</h2>
                   <p className="text-sm text-gray-600">{item.excerpt}</p>

                   <div className="flex justify-between text-xs text-gray-500">
                     <span>{item.author}</span>
                     <span>{item.date}</span>
                   </div>

                   <span className="text-xs text-gray-400">
                     {item.readTime}
                   </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default SliderBlog;