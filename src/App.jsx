import React, { useState } from 'react'
import Loader from './components/Loader';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import Services from './components/Services';

const App = () => {
  const [isLoading, setisLoading] = useState(true);
  return (
    <div className='bg-white min-h-screen flex flex-col'>
    {isLoading && (<Loader onFinish={() => 
      setisLoading(false)} />
    )}
    {!isLoading && (
      <main className='flex-1'>
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Services />
        <Contact />
      </main>
    )}
    </div>
  )
}

export default App
