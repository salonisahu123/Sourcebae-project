import React from 'react'
import Navbar from '../Components/Navbaar'
import Hiring from '../Components/Hiring'
import HomeFooter from '../Components/HomeFooter'
import ClientAndTalentLoveSourcebae from '../Components/ClientAndTalentLoveSourcebae'
import SeeHowSourcebae from '../Components/SeeHowSourcebae'

const AccessOfTopDeveloper = () => {
  return (
    <div> 
      <Navbar/>
      <SeeHowSourcebae/>
      <ClientAndTalentLoveSourcebae/>
      <Hiring/>
       <HomeFooter/>
    </div>
  )
}

export default AccessOfTopDeveloper
