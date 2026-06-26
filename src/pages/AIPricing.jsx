import React from 'react'
import NavbaarPH from '../Components/NavbaarPH'
import PricingSection from '../Components/PricingCard'
import PricingComparison from '../Components/PricingComparison'
import FrequentlyPricing from '../Components/FrequentlyPricing'
import SairaTransform from '../Components/SairaTransform'
import FutureAIWorkforce from '../Components/FutureAIWorkforce'
import HomansAIFooter from '../Components/HomansAIFooter'

const AIPricing = () => {
  return (
    <div>
      <NavbaarPH/>
      <PricingSection/>
      <PricingComparison/>
      <FrequentlyPricing/>
      <SairaTransform/>
        <FutureAIWorkforce/>
      <HomansAIFooter/>

    </div>
  )
}

export default AIPricing
