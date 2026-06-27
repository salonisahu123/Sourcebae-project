import React from 'react'

import { Route, Routes } from 'react-router'
import Home from '../pages/Home'
import Products from '../pages/Products'
import Resources from '../pages/Resources'
import Telent from '../pages/Telent'

import NavneetSourcebae from '../pages/NavneetSourcebae'
import TermsAndConditions from '../pages/TermsAndConditions'
import WySourcebae from '../pages/WySourcebae'
import HomansAI from '../Components/HomansAI'
import HAIHomepage from '../Components/HAIHomepage'
import BookADemoHAI from '../Components/BookADemoHAI'
import AIHome from '../pages/AIHome'
import AISaira from '../pages/AISaira'
import AIPricing from '../pages/AIPricing'
import AIPartner from '../pages/AIPartner'

import TermsAndConditionsHOMEAI from '../pages/TermsAndConditionsHOMEAI'

import PrivacyPolicyHomeAI from '../pages/PrivacyPolicyHomeAI'
import MeetSchedule from '../Components/MeetSchedule'
import WatchDemo from '../pages/WatchDemo'
import Blog from '../pages/Blog'
import Glossary from '../pages/Glossary'
import Blogs from '../pages/Blogs'
import AccessOfTopDeveloper from '../pages/AccessOfTopDeveloper'
import DeveloperRegister from '../pages/DeveloperRegister'
import PrivacyPolicyAI from '../Components/PrivacyPolicyAI'
import Newsletter from '../pages/Newsletter'
import BrowserRemoteJobs from '../pages/BrowserRemoteJobs'
import GetHired from '../pages/GetHired'
import Login from '../Components/Login'
import ExploreExpertTalent from '../pages/ExploreExpertTalent'
import AboutUs from '../pages/Aboutus'
import Aboutus from '../pages/Aboutus'
import GlossaryList from '../Components/GlossaryList'



const AppRouter = () => {
  return (

    <Routes>
      <Route path='/' element={<Home/>} />
          <Route path='/access-of-top-developers' element={<AccessOfTopDeveloper/>}/>
          <Route path='/about-us' element={<Aboutus/>}/>
          <Route path='/navneet-sourcebae' element={<NavneetSourcebae/>} />
          <Route path='/terms-and-conditions'  element={<TermsAndConditions/>}/>
          <Route path='/developer/register' element={<DeveloperRegister/>}/>
          <Route path='/privacy-policy' element={<PrivacyPolicyHomeAI/>} />

          <Route path='/login' element={<Login/>}/>
          <Route path='/explore-expert-talent' element={<ExploreExpertTalent/>}/>



        
      <Route path='/product' element={<Products/>}/>
            <Route path='/humans.ai' element={<HomansAI/>}/>
                  <Route path='/humans.ai' element={<AIHome/>}/>
                  <Route path='/terms-and-condition'  element={<TermsAndConditionsHOMEAI/>}/>
                  <Route path='/human.ai/privacy-policy' element={<PrivacyPolicyAI/>} />


                       

                  <Route path='/product/saira' element={<AISaira/>}/>
                      <Route path='/meet-schedule' element={<MeetSchedule/>}/>
                  <Route path='/pricing' element={<AIPricing/>} />
                  <Route path='/partnership' element={<AIPartner/>} />
                  <Route path='/watch-demo' element={<WatchDemo/>}/>
                  <Route path='/blog' element={<Blog/>}/>
                  <Route path='/glossary' element={<Glossary/>} />
                  <Route path='/glossary/buyout-clause' element={<GlossaryList/>} />

     



            <Route path='/haihomepage' element={<HAIHomepage/>}/>
            <Route path='/book-a-demo' element={<BookADemoHAI/>} />
        

      <Route path='/why-Sourcebae' element={<WySourcebae/>}/>
      <Route path='/resources' element={<Resources/>}/>
              <Route path='/blogs' element={<Blogs/>}/>
              <Route path='/newsletter' element={<Newsletter/>} />
              {/* call-with-sourcebae?month=2026-03 */}
      <Route path='/telent' element={<Telent/>}/>
      <Route path='/dashboard/jobs' element={<BrowserRemoteJobs/>}/>
      {/* <Route path='/register' element={<GetHired/>}/> */}



    </Routes>
  )
}

export default AppRouter
