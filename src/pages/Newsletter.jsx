import React from 'react'
import Navbar from '../Components/Navbaar'
import NewsletterBanner from '../Components/NewsletterBanner'
import NewsletterMultiDiv from '../Components/NewsletterMultiDiv'
import Hiring from '../Components/Hiring'
import HomeFooter from '../Components/HomeFooter'

const Newsletter = () => {
  return (
    <div>
     <Navbar/>
     <NewsletterBanner/>
     <NewsletterMultiDiv/>
      <Hiring/>
      <HomeFooter/>
       
    </div>
  )
}

export default Newsletter
