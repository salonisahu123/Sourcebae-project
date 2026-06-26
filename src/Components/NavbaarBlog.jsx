import React from 'react'

const NavbaarBlog = () => {
  return (
    <div className='flex items-center justify-between py-5 px-20'>
      <img src="/Sourcebae-logo.png" alt="" />
     <a href="/book-a-demo" className="w-full sm:w-auto">
        <button
          className={`
            w-full sm:w-auto
            rounded-xl
            tracking-tight
            px-6 py-2
            
            text-base
            sm:text-lg
            md:text-xl
            font-semibold
            border border-[#d9d7e0]
            shadow-md
            transition-all duration-300
            hover:shadow-lg
            active:scale-95
            text-white
            bg-blue-600
          
          `}
        >
          Book a demo
        </button>
      </a>
    </div>

  )
}

export default NavbaarBlog
