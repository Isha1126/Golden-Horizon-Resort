import React from 'react'
import HeroSection from '../components/Hero'
import About from '../components/About'
import RetreatSlider from '../components/RetreatSlider'
import RewardsProgram from '../components/RewardsProgram'
import OffersSection from '../components/Offers'
import EventsSection from '../components/EventsSection'
import SuitSpotSection from '../components/SuitSpotSection'
import GuestFeedbackSection from '../components/GuestFeedbackSection'

const Home = () => {
  return (
    <div>
      <HeroSection />
      <About />
      <RetreatSlider />
      <RewardsProgram />
      <OffersSection />
      <EventsSection />
      <SuitSpotSection />
      <GuestFeedbackSection />
    </div>
  )
}

export default Home