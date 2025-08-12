import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Soldier from './components/Soldier'
import WhatWeWant from './components/WhatWeWant'
import Footer from './components/Footer'

function App() {
  return (
    <div className='w-full relative'>
      <div className='absolute w-full h-full bg-[rgba(0,0,0,0.94)]'></div>

      <div className='absolute z-10 w-full '>
        {/* <Header/> */}
        <Hero/>
        <About/>
        <Soldier/>
        <WhatWeWant/>
        <Footer/>
      </div>

      <video 
        src="video/សម្លេងខ្មែរ.mp4" 
        className='w-full h-full pointer-events-none object-cover fixed brightness-30' 
        muted loop autoPlay
      />

      <img src="./image/cloud.png" alt="" className='w-full z-5 fixed bottom-[-220px]'/>
    </div>
  )
}

export default App
