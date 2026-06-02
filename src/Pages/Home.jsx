import React from 'react'
import TargetCursor from '../Components/TargetCursor.jsx'
import Bg from '../Components/Bg.jsx'
import Nav from '../Components/Nav.jsx'
import Robo from '../models/robo.jsx'
import { Canvas } from '@react-three/fiber'
const Home = () => {
  return (
     <div className='relative '>
      <Bg/>
      <Nav/>
      <h1 className='cursor-target p-1.5 absolute top-1/5 left-1/10 -translate-x-1/2 -translate-y-1/2 transform rotate-[-20deg] text-3xl font-bold text-white'>Coming Soon !!!!

      </h1>  
      <h1 className='cursor-target p-1.5 absolute top-3/10 left-1/3 -translate-x-1/2 -translate-y-1/2 text-5xl font-bold text-white'>

      
      Termination , YSWS by HACK CLUB 
      </h1>
      <h1 className='cursor-target p-1.5 absolute top-17/40 left-1/4 -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-white'>

      
      Termination , YSWS by HACK CLUB 
      <br/>
         Build Robot to participate in robot combat
      </h1>

      <a className='cursor-target p-1.5 absolute top-3/5 left-1/4 -translate-x-1/2 -translate-y-1/2 text-6xl font-bold text-white bg-[#220707] rounded-lg border-2 border-[#080808] hover:bg-[#EDD9CC] hover:text-[#220707] transition'
      href='https://rsvp.hackclub.community/termination'
      >RSVP</a>
      <TargetCursor 
        spinDuration={2}
        hideDefaultCursor
        parallaxOn
        hoverDuration={0.2}
      />
    </div>
  )
}

export default Home



