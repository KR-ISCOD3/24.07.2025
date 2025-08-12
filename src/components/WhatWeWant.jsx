import React from 'react'
import { ReactTyped } from "react-typed";

function WhatWeWant() {
  return (
    <div id='want' className='md:w-[75%] mx-auto mt-4  md:mt-40 text-center px-3 pb-20'>
      <h1  className='text-4xl lg:text-5xl font-bold text-white border-t-1 border-dashed border-gray-200 pt-20'>
        <span data-aos="fade-up" data-aos-delay="100">WHAT </span>
        <span data-aos="fade-up" data-aos-delay="200" className='text-red-600'>WE </span> 
        <span data-aos="fade-up" data-aos-delay="300">WANT</span>
     </h1>
      

      <div className="mt-6 lg:mt-20 flex gap-4 overflow-x-auto lg:overflow-x-hidden lg:justify-between pb-20">
        <div data-aos="fade-up" data-aos-delay="100" className="w-[100%] lg:w-[32%] h-[500px] md:h-[600px] bg-sky-600 shrink-0 rounded-lg overflow-hidden border-3 border-white">
          <video src="video/sreynea_nea.mp4" autoPlay muted controls loop className='w-full h-full object-cover'/>
        </div>
        <div data-aos="fade-up" data-aos-delay="200" className="w-[100%] lg:w-[32%] h-[500px] md:h-[600px] bg-sky-600 shrink-0 rounded-lg overflow-hidden border-3 border-white">
          <video src="video/chrisdina.mp4" autoPlay muted controls loop className='w-full h-full object-cover'/>
        </div>
        <div data-aos="fade-up" data-aos-delay="300" className="w-[100%] lg:w-[32%] h-[500px] md:h-[600px] bg-sky-600 shrink-0 rounded-lg overflow-hidden border-3 border-white">
          <video src="video/megamind.mp4" autoPlay muted controls loop className='w-full h-full object-cover'/>
        </div>
      </div>

      <div data-aos="fade-up" className='p-5 md:p-12 border-2 border-white lg:w-[50%] mx-auto mt-2 rounded-lg'>
        <p className='text-xl text-white '>
          <ReactTyped
            strings={[
              `Cambodia is a peaceful nation. We don’t want war. We want to live in harmony, raise our children in safety, and build a better future. 
              But now, our people are living in fear. Too many innocent lives have been lost, too many families destroyed. 
              There are cries in every village, pain in every heart. We are suffering, struggling to survive. 
              And yet, you Siem claim to want peace, while your actions speak of war. 
              Why do you bring violence to our doorstep? Why do you cause pain to people who only want to live in peace? 
              We ask for justice, we ask for truth, and above all, we beg you stop the war. 
              Let Cambodia breathe. Let our people live.`
            ]}
            typeSpeed={90} // speed of typing
            backSpeed={0}  // speed of backspacing (0 means no backspacing)
            showCursor={true} // blinking cursor
          />
        </p>
        
      </div>
      <br /><br />
    </div>
  )
}

export default WhatWeWant
