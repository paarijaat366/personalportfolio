import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-white w-full h-[13vh] flex justify-between items-center border-b border-gray-500 border-b-solid'>
        <div className='text-gray-800 font-["Barlow_Condensed"] text-4xl font-medium tracking-[1.5px] uppercase p-5 ml-5'>PAARIJAAT</div>
        <div className='justify-center items-center flex gap-20 text-gray-500 font-semibold ml-5 p-5 text-xl font-["Poppins"] uppercase'>
      <a href="#hero" className='text-xl'>Home</a>
      <a href="#about" className='text-xl'>About</a>
      <a href="#portfolio" className='text-xl'>Portfolio</a>
      <a href="#contact" className='text-xl'>Contact</a>
      </div><div className='justify-end flex gap-10 mr-10 p-10'>
      <a href="https://www.linkedin.com/in/paarijaat-awasthi-542790327/"><img src="linkedin-transparent.svg" alt="" className='w-5 h-5'/></a>
      <a href="https://www.instagram.com/krishna_awasthi__22/"><img src="insta.svg" alt="" className='w-5 h-5 bg-black'/></a>
      </div>
    </div>
  )
}

export default Navbar
