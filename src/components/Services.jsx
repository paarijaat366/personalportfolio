import React from 'react'

const Services = () => {
  return (
    <div className='mx-auto mt-12 w-[95%] bg-gray-100 px-4 py-8 font-[Barlow_Condensed] tracking-[1.5px] sm:px-6 md:mt-20 md:px-10 md:py-12'>
      <h1 className='text-center text-4xl uppercase md:text-5xl'>
        My Services
      </h1>

      <div className='mt-8 grid grid-cols-1 gap-8 text-center md:mt-12 md:grid-cols-2 md:gap-10 lg:gap-x-16'>
        <aside className='space-y-8 md:space-y-10'>
          <div>
            <h2 className='mb-3 text-2xl uppercase md:text-3xl'>
              Frontend Development
            </h2>
            <p className='text-gray-600'>
              I specialize in creating visually appealing and user-friendly web
              interfaces using modern frontend technologies such as React, HTML,
              CSS, and JavaScript. I focus on delivering responsive designs that
              provide an optimal user experience across various devices.
            </p>
          </div>

          <div>
            <h2 className='mb-3 text-2xl uppercase md:text-3xl'>
              Backend Development
            </h2>
            <p className='text-gray-600'>
              I have experience in building robust backend systems using Node.js
              and Express.js. I can design and implement RESTful APIs, handle
              database operations, and ensure the security and scalability of
              web applications.
            </p>
          </div>

          <div>
            <h2 className='mb-3 text-2xl uppercase md:text-3xl'>
              Database and Deployment
            </h2>
            <p className='text-gray-600'>
              I have experience in designing and managing databases, as well as
              deploying and maintaining web applications in various environments.
            </p>
          </div>
        </aside>

        <aside className='space-y-8 md:space-y-10'>
          <div>
            <h2 className='mb-3 text-2xl uppercase md:text-3xl'>
              Content Writing
            </h2>
            <p className='text-gray-600'>
              I specialize in creating engaging and informative content for
              websites, blogs, and marketing materials. I focus on delivering
              clear, compelling messages that resonate with target audiences.
            </p>
          </div>

          <div>
            <h2 className='mb-3 text-2xl uppercase md:text-3xl'>
              SEO and Digital Marketing
            </h2>
            <p className='text-gray-600'>
              I have experience in optimizing websites for search engines and
              implementing digital marketing strategies to increase online
              visibility and drive traffic.
            </p>
          </div>

          <div>
            <h2 className='mb-3 text-2xl uppercase md:text-3xl'>
              Eager to work
            </h2>
            <p className='text-gray-600'>
              I am excited about the opportunity to contribute my skills and
              passion for web development to a dynamic team.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default Services