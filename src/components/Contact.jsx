import React from 'react'
import { useState } from 'react'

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
    <div className='w-full h-[90vh] relative  justify-center items-center mt-30' id='contact'>
      <h1 className='text-5xl font-[Barlow_Condensed] tracking-[1.5px] text-center'>CONTACT ME!</h1>
      <form action="https://formspree.io/f/xkjbnpzv" method="POST" className='flex flex-col items-center justify-center mt-10' onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder='Your Name' className='w-[50%] h-10 mb-5 p-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500' required />
        <input type="email" name="email" placeholder='Your Email' className='w-[50%] h-10 mb-5 p-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500' required />
        <textarea name="message" placeholder='Your Message' className='w-[50%] h-40 mb-5 p-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500' required></textarea>
        <button
  type="submit"
  disabled={status === 'sending'}
  className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-60"
>
  {status === 'sending' ? 'Sending…' : 'Send Message'}
</button>

<p role="status" className="mt-3 text-sm">
  {status === 'sent' && 'Thanks! Your message was sent.'}
  {status === 'error' && 'We couldn’t confirm delivery. Please try again.'}
</p>
      </form>
      <div className='ml-50'>
      <h1 className='text-4xl font-[Barlow_Condensed] tracking-[1.5px] mt-20 '>QUICK CONTACT</h1>
      <p className='text-lg font-[Barlow_Condensed] tracking-[1.5px] mt-5'>Email: <a href="mailto:paarijaat366@gmail.com" className='text-blue-500 hover:underline'>paarijaat366@gmail.com</a></p>
      <p className='text-lg font-[Barlow_Condensed] tracking-[1.5px] mt-2'>Phone: <a href="tel:+919236265358" className='text-blue-500 hover:underline'>+91 92362 65358</a></p>
      </div>
    </div>
  )
}

export default Contact
