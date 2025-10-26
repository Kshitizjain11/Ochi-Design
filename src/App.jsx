import React from 'react'
import {Navbar,LandingPage, Marquee, About, Eyes, Featured, Cards, Footer} from './Components/index'
import LocomotiveScroll from 'locomotive-scroll';
function App() {

  const locomotiveScroll = new LocomotiveScroll();

  return (
    <>

    <div className='w-full min-h-screen  text-white bg-zinc-800' >
    <Navbar/>
    <LandingPage/>
    <Marquee/>
    <About/>
    <Eyes/>
    <Featured/>
    <Cards/>
    <Footer/>
    </div>
    </>
  )
}

export default App