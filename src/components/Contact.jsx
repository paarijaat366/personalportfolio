import React, { useState } from 'react'

const fieldClassName =
  'mb-5 w-full rounded-md border border-gray-400 p-2 text-base focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500'

const Contact = () => {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(event) {
    event.preventDefault()

    const form = event.currentTarget
    setStatus('sending')

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })

      if (!response.ok) {
        setStatus('error')
        return
      }

      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div id='contact' className='mt-16 w-full px-4 pb-10 sm:px-6 md:mt-24 lg:mt-30'>
      <h1 className='text-center font-[Barlow_Condensed] text-4xl tracking-[1.5px] md:text-5xl'>
        CONTACT ME!
      </h1>

      <form
        action='https://formspree.io/f/xkjbnpzv'
        method='POST'
        onSubmit={handleSubmit}
        className='mx-auto mt-8 flex w-full max-w-3xl flex-col items-center sm:mt-10 md:w-2/3 lg:w-1/2'
      >
        <input
          type='text'
          name='name'
          placeholder='Your Name'
          className={`${fieldClassName} h-10`}
          required
        />

        <input
          type='email'
          name='email'
          placeholder='Your Email'
          className={`${fieldClassName} h-10`}
          required
        />

        <textarea
          name='message'
          placeholder='Your Message'
          className={`${fieldClassName} min-h-40 resize-y`}
          required
        />

        <button
          type='submit'
          disabled={status === 'sending'}
          className='rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-60'
        >
          {status === 'sending' ? 'Sending…' : 'Send Message'}
        </button>

        <p role='status' className='mt-3 text-center text-sm'>
          {status === 'sent' && 'Thanks! Your message was sent.'}
          {status === 'error' && 'We couldn’t confirm delivery. Please try again.'}
        </p>
      </form>

      <div className='mt-12 font-[Barlow_Condensed] tracking-[1.5px] md:mx-auto md:mt-20 md:w-2/3 lg:ml-44 lg:mr-0 lg:w-auto'>
        <h2 className='text-3xl md:text-4xl'>QUICK CONTACT</h2>

        <p className='mt-5 text-lg [wrap:anywhere]'>
          Email:{' '}
          <a href='mailto:paarijaat366@gmail.com' className='text-blue-500 hover:underline'>
            paarijaat366@gmail.com
          </a>
        </p>

        <p className='mt-2 text-lg'>
          Phone:{' '}
          <a href='tel:+919236265358' className='text-blue-500 hover:underline'>
            +91 92362 65358
          </a>
        </p>
      </div>
    </div>
  )
}

export default Contact