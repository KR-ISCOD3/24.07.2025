import React from 'react'

function Header() {
  return (
    <div className='w-full py-5 sticky top-0 z-50'>
      <ul className='hidden lg:flex justify-center' data-aos="fade-down" data-aos-delay="700">
        <a href="#home">
            <li className='mx-6 text-xl text-white hover:text-red-500 transition-all font-medium hover:scale-110 uppercase'>Home</li>
        </a>
        <a href="#stance">
            <li className='mx-6 text-xl text-white hover:text-red-500 transition-all font-medium hover:scale-110 uppercase'>Our Stance</li>
        </a>
        <a href="#soldies">
            <li className='mx-6 text-xl text-white hover:text-red-500 transition-all font-medium hover:scale-110 uppercase'>Solidier</li>
        </a>
        <a href="#want">
            <li className='mx-6 text-xl text-white hover:text-red-500 transition-all font-medium hover:scale-110 uppercase'>What We Want</li>
        </a>
      </ul>
    </div>
  )
}

export default Header
