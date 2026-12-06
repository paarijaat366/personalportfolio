import React from 'react'

const Navbar = () => {
  return (
    <div className='flex w-full flex-wrap items-center justify-between gap-y-3 border-b border-solid border-gray-500 bg-white px-4 py-3 md:min-h-[13vh] xl:px-0 xl:py-0'>
      <div className='text-2xl font-["Barlow_Condensed"] font-medium tracking-[1.5px] text-gray-800 uppercase sm:text-3xl xl:ml-5 xl:p-5 xl:text-4xl'>
        PAARIJAAT
      </div>

      <div className='order-last flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 font-["Poppins"] text-sm font-semibold text-gray-500 uppercase sm:gap-x-6 sm:text-base md:order-0 md:w-auto lg:gap-x-12 lg:text-lg xl:ml-5 xl:gap-x-20 xl:p-5 xl:text-xl'>
        <a href='#hero'>Home</a>
        <a href='#about'>About</a>
        <a href='#portfolio'>Portfolio</a>
        <a href='#contact'>Contact</a>
      </div>

      <div className='flex shrink-0 items-center justify-end gap-4 lg:gap-6 xl:mr-10 xl:gap-10 xl:p-10'>
        <a href='https://www.linkedin.com/in/paarijaat-awasthi-542790327/'>
          <img src='linkedin-transparent.svg' alt='' className='h-5 w-5' />
        </a>
        <a href='https://www.instagram.com/krishna_awasthi__22/'>
          <img src='insta.svg' alt='' className='h-5 w-5 bg-black' />
        </a>
      </div>
    </div>
  )
}

export default Navbar