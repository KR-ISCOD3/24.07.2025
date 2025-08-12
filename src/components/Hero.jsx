import React from 'react'

function Hero() {
  return (
    <div id='home' className='w-full h-[80vh] grid place-content-center'>
      <div className='text-center' data-aos="zoom-in" data-aos-delay="600">
        <h1 className='text-white text-4xl lg:text-8xl font-bold '>24.July.<span className='text-red-700'>2025</span></h1>
        <p className='text-white mt-5 text-xl lg:text-2xl mb-2'>They start the war first</p>
        <img src="image/cambodia.png" alt="" className='w-[250px] mx-auto drop-shadow-[0_0_3px_white]'/>
      </div>
    </div>
  )
}

export default Hero
