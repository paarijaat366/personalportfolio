import React from 'react'

const Hero = () => {
  return (
    <div className='w-full h-[90vh] relative flex justify-center items-center' id='hero'>
      <img src="hero.webp" alt="main hero image" className='w-full h-[90vh] object-cover'/>
      <div className="absolute left-1/2 transform -translate-x-1/2 text-center  font-bold ">
      <h2 className="text-2xl md:text-4xl font-bold  mb-4 text-gray-800 font-['Barlow_Condensed']">Hello, I am</h2>
        <h1 className="text-4xl md:text-6xl  mb-4 text-black font-['Barlow_Condensed'] tracking-[1.5px]"> Paarijaat Awasthi</h1>
        <br />
        <p className="text-lg md:text-xl text-gray-600 font-['Barlow_Condensed'] tracking-[1.5px]">Co-founder of Nexwith. A passionate Full Stack Developer, SEO specialist and digital marketer, and copywriter.</p>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1/4 "></div>
      </div>
    
  )
}

export default Hero
