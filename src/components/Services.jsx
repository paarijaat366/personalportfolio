import React from 'react'

const Services = () => {
  return (
    <div className=' mx-auto w-[95%] h-full items-center justify-center mt-20 bg-gray-100 font-[Barlow_Condensed] tracking-[1.5px]'>
      <h1 className='text-5xl text-center font-[Barlow_Condensed] tracking-[1.5px] uppercase m-10'>My Services</h1>
      <div className='flex'>
      <aside className='w-[50%] h-full flex flex-col items-center justify-center gap-10 mt-10 pl-10'>
        <h1 className='text-3xl text-center font-[Barlow_Condensed] tracking-[1.5px] uppercase m-1 mt-10'>Frontend Development</h1>
        <p className='text-gray-600 text-center'>I specialize in creating visually appealing and user-friendly web interfaces using modern frontend technologies such as React, HTML, CSS, and JavaScript. I focus on delivering responsive designs that provide an optimal user experience across various devices.</p>
        <h1 className='text-3xl text-center font-[Barlow_Condensed] tracking-[1.5px] uppercase m-1'>Backend Development</h1>
        <p className='text-gray-600 text-center'>I have experience in building robust backend systems using Node.js and Express.js. I can design and implement RESTful APIs, handle database operations, and ensure the security and scalability of web applications.</p>
        <h1 className='text-3xl text-center font-[Barlow_Condensed] tracking-[1.5px] uppercase m-1'>Database and Deployment</h1>
        <p className='text-gray-600 text-center'>I have experience in designing and managing databases, as well as deploying and maintaining web applications in various environments.</p>
      </aside>
      <aside className='w-[50%] h-full flex flex-col items-center justify-center gap-10 mt-10 pl-10'>
        <h1 className='text-3xl text-center font-[Barlow_Condensed] tracking-[1.5px] uppercase m-1 mt-10'>Content Writing</h1>
        <p className='text-gray-600 text-center'>I specialize in creating engaging and informative content for websites, blogs, and marketing materials. I focus on delivering clear, compelling messages that resonate with target audiences.</p>
        <h1 className='text-3xl text-center font-[Barlow_Condensed] tracking-[1.5px] uppercase m-1'>SEO and Digital Marketing</h1>
        <p className='text-gray-600 text-center'>I have experience in optimizing websites for search engines and implementing digital marketing strategies to increase online visibility and drive traffic.</p>
        <h1 className='text-3xl text-center font-[Barlow_Condensed] tracking-[1.5px] uppercase m-1'>Eager to work</h1>
        <p className='text-gray-600 text-center'>I am excited about the opportunity to contribute my skills and passion for web development to a dynamic team.</p>
      </aside>
      </div>
    </div>
  )
}

export default Services
