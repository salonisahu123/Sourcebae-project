import React from 'react'
import NavbarBlog from '../Components/NavbarBlog'
import BlogHero from '../Components/BlogHero'
import BlogSections from '../Components/BlogSections'
import BlogGrid from '../Components/BlogGrid'
import SliderBlog from '../Components/SliderBlog'
import CTASection from '../Components/CTASection'
import BlogFooter from '../Components/BlogFooter'


const Blogs = () => {
  return (
    <div>
      <NavbarBlog/>
      <BlogHero/>
      <BlogSections/>
      <BlogGrid/>
      <SliderBlog/>
      <CTASection/>
        <BlogFooter/>
    </div>
  )
}

export default Blogs
