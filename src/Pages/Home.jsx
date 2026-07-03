import React from 'react'
import Bg from '../Components/Bg.jsx'
import Nav from '../Components/Nav.jsx'
import Hero from '../Components/Hero.jsx'
import HazardStripe from '../Components/HazardStripe.jsx'
import HowItWorks from '../Components/HowItWorks.jsx'
import Rewards from '../Components/Rewards.jsx'
import Faq from '../Components/Faq.jsx'
import Footer from '../Components/Footer.jsx'

const Home = () => (
  <div className="relative min-h-screen">
    <Bg />
    <Nav />
    <main>
      <Hero />
      <HazardStripe />
      <HowItWorks />
      <Rewards />
      <Faq />
    </main>
    <Footer />
  </div>
)

export default Home
