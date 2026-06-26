import React from 'react'
import NavbaarPH from '../Components/NavbaarPH'
import RecruitmentGlossary from '../Components/RecruitmentGlossary'
import GlossaryList from '../Components/GlossaryList'
import ScaleGrowthSection from '../Components/ScaleGrowthSection'
import HomansAIFooter from '../Components/HomansAIFooter'

const Glossary = () => {
  return (
    <div>
      <NavbaarPH/>
      <RecruitmentGlossary/>
      <GlossaryList/>
          <ScaleGrowthSection/>
    <HomansAIFooter />
  
    </div>
  )
}

export default Glossary
