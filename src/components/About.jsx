import React from 'react'

const About = () => {
  return (
    <div
      id='about'
      className='mt-12 flex w-full flex-col gap-8 px-5 md:mt-25 md:flex-row md:items-center md:gap-10 lg:gap-15 lg:px-10'
    >
      <aside className='flex justify-center md:w-[45%] md:shrink-0'>
        <img
          src='about.png'
          alt=''
          className='h-auto w-full max-w-[400px]'
        />
      </aside>

      <aside className='min-w-0 flex-1 lg:py-15'>
        <h1 className='mb-4 font-arial text-3xl font-bold text-gray-800 md:text-4xl'>
          About Me
        </h1>

        <p className='font-arial text-base text-gray-600 md:text-lg'>
          I am Paarijaat Awasthi. Co-founder of Nexwith. Alongside, I am a
          passionate Full Stack Developer, SEO specialist, digital marketer, and
          copywriter. I have experience in building several web applications
          using modern technologies.
        </p>

        <div className='mt-6 space-y-3 font-arial text-base text-gray-600 md:mt-8 md:text-xl'>
          <p className='[wrap:anywhere]'>
            <b>Email:</b> paarijaat366@gmail.com
          </p>
          <p>
            <b>Languages:</b> English, Hindi
          </p>
        </div>

        <h1 className='mb-4 mt-8 font-arial text-2xl font-bold text-gray-800 md:text-3xl'>
          SKILLS
        </h1>

        <div className='w-full space-y-5 md:w-[80%]'>
          <div>
            <p>Frontend Development, React js, Animations</p>
            <div className='mt-1 h-1 bg-gray-400'>
              <div className='h-full w-[95%] bg-green-500' />
            </div>
          </div>

          <div>
            <p>Backend Development, Node js, and Databases</p>
            <div className='mt-1 h-1 bg-gray-400'>
              <div className='h-full w-[80%] bg-green-500' />
            </div>
          </div>

          <div>
            <p>Deployment and Maintenance</p>
            <div className='mt-1 h-1 bg-gray-400'>
              <div className='h-full w-[50%] bg-green-500' />
            </div>
          </div>

          <div>
            <p>Digital Marketing, SEO, and Copywriting</p>
            <div className='mt-1 h-1 bg-gray-400'>
              <div className='h-full w-[75%] bg-green-500' />
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}

export default About