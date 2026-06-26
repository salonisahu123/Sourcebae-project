import React from 'react'
import Offer from '../Components/Offer'
import Navbaar from '../Components/Navbaar'
import Textdiv from '../Components/Textdiv'
import TeamComponent from '../Components/TeamComponent'
import VideoDiv from '../Components/VideoDiv'
import ApplicationWord from '../Components/ApplicationWord'
import WeHelp from '../Components/WeHelp'
import SourcebaeVision from '../Components/SourcebaeVision'
import PartnerNetwork from '../Components/PartnerNetwork'
import ClientsSourcebae from '../Components/ClientsSourcebae'
import Hiring from '../Components/Hiring'
import HomeFooter from '../Components/HomeFooter'



const Home = () => {
  return (
        <div className='h-screen w-full '>
        <Navbaar/>
        <Textdiv/>
        <TeamComponent/>
        <Offer/>
        <VideoDiv/>
        <ApplicationWord/>
        <WeHelp/>
        <SourcebaeVision/>
        <PartnerNetwork/>
        <ClientsSourcebae/>
        <Hiring/>
        <HomeFooter/>
       
    </div>
  )
}

export default Home