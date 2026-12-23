import React from 'react'
import NavbaarPH from './NavbaarPH'
import HAIHomepage from './HAIHomepage'
import TrustedByLeadingTeams from './TrustedByLeadingTeams'
import WhatMakesSairaDifferent from './WhatMakesSairaDifferent'
import CompaniesAreTalkingcard from './CompaniesAreTalkingcard'
import ATS from './ATS'
import CandidateLovesSaira from './CandidateLovesSaira'
import FutureAIWorkforce from './FutureAIWorkforce'
import HomansAIFooter from './HomansAIFooter'

const HomansAI = () => {
  return (
    <div className='min-h-screen w-full overflow-x-clip bg-white text-gray-900'>
      <NavbaarPH/>
      <HAIHomepage/>
      <TrustedByLeadingTeams/>
      <WhatMakesSairaDifferent/>
      <CompaniesAreTalkingcard/>
      <ATS/>
      <CandidateLovesSaira/>
      <FutureAIWorkforce/>
      <HomansAIFooter/>

      

  
    </div>
  )
}

export default HomansAI
