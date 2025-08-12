import React from 'react'

function Footer() {
  return (
    <div className='w-full text-center pb-10'>
      <h1 className='text-4xl text-white'>
        #Trust for Cambodia
      </h1>
      <p className="text-white mt-2">
        &copy; {new Date().getFullYear()} Trust for Cambodia. All rights reserved.
      </p>
    </div>
  )
}

export default Footer
