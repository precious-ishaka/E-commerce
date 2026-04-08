import React from 'react'
import Hero from '../Components/Hero.jsx'
import LCollection from '../Components/LCollection.jsx'
import BestSeller from '../Components/BestSeller.jsx'
import Policy from '../Components/Policy.jsx'
import NewsLetter from '../Components/NewsLetter.jsx'
const Home = () => {
  return (
    <div>
      <Hero/>
      <LCollection/>
      <BestSeller/>
      <Policy/>
      <NewsLetter/>
    </div>
  )
}

export default Home