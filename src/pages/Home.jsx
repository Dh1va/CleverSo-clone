import React from 'react'
import HeroSection from '../components/HeroSection'
import ServicesSection from '../components/ServicesSection'
import OurWork from '../components/OurWork'
import ContactForm from '../components/ContactForm'


const Home = () => {
  return (
    <div>
        <HeroSection/>
        <ServicesSection/>
        <OurWork/>
        <ContactForm/>
    </div>
  )
}

export default Home