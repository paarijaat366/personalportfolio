import React from 'react'

const About = () => {
  return (
    <div className='w-full h-full flex mt-25' id='about'>
      <aside className='w-[45%] h-full items-center flex mt-5 ml-5'>
        <img src="about.png" alt="" className="w- h-full object-cover" />
      </aside>
      <aside className='w-[50%] h-full flex flex-col  m-15'>
        <h1 className='text-4xl md:text-4xl font-bold mb-4 text-gray-800 font-arial'>About Me</h1>
        <p className='text-medium md:text-lg text-gray-600 font-arial gap-2 '>I am Paarijaat Awasthi. Co-founder of Nexwith. Alongside, I am a passionate Full Stack Developer, SEO specialist, digital marketer, and copywriter.I have experience in building several web applications using modern technologies. </p>
        <br /><br />
        <p className='text-lg md:text-xl text-gray-600 font-arial '><b>Email:</b> paarijaat366@gmail.com</p>
        <br />
        <p className='text-lg md:text-xl text-gray-600 font-arial '><b>Languages:</b> English, Hindi</p>
        <br /><br />
        <h1 className='text-3xl font-bold mb-4 text-gray-800 font-arial'>SKILLS</h1>
        <br />
        <p>Frontend Development, React js, Animations</p>
        <div className='flex bg-gray-400 w-[80%] h-1'>
          <div className='bg-green-500 h-full w-[95%]'></div>
        </div>
        <br /> 
        <p>Backend Development, Node js, and Databases</p>
        <div className='flex bg-gray-400 w-[80%] h-1'>
          <div className='bg-green-500 h-full w-[80%]'></div>
        </div>
        <br />  
        <p>Deployment and Maintenance</p>
        <div className='flex bg-gray-400 w-[80%] h-1'>
          <div className='bg-green-500 h-full w-[50%]'></div>
        </div>
        <br /> 
        <p>Digital Marketing, SEO, and Copywriting</p>
        <div className='flex bg-gray-400 w-[80%] h-1'>
          <div className='bg-green-500 h-full w-[75%]'></div>
        </div>
      </aside>
      
    </div>
  )
}

export default About
