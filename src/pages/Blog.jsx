import React from 'react'
import NavbaarResources from '../Components/NavbaarResources'
import InsightsSection from '../Components/InsightsSection'
import BlogSection from '../Components/BlogSection'
import BlogHighlight from '../Components/BlogHighlight'
import ScaleGrowthSection from '../Components/ScaleGrowthSection'
import HomansAIFooter from '../Components/HomansAIFooter'

const Blog = () => {
  return (
    <div className='bg-[#FCFCFF]'>
    <NavbaarResources/>
    <InsightsSection/>
    <BlogSection/>
    <BlogHighlight/>
    <ScaleGrowthSection/>
    <HomansAIFooter />
    </div>
  )
}

export default Blog
