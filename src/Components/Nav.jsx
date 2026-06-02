import React from 'react'
import TargetCursor from '../Components/TargetCursor.jsx'
import Bg from '../Components/Bg.jsx'
const Nav = () => {
  return (
    <header className='absolute overflow-hidden top-0 left-0 flex items-center justify-between w-full text-5xl select-none'>
      <a href='https://hackclub.com/'>
        <img src="../public/hclogo.png" alt="Logo" className=' ml-1 h-[15vh] transition hover:rotate-[18deg] '/>
      </a>
    
  <nav className="gap-4  ">
    <a className='cursor-target mx-4 hover:scale-[1.2] hover:text-[#EDD9CC]! transition inline-block ' href="./faqs">FAQs</a>
    <a className='cursor-target mx-4 hover:scale-[1.2] hover:text-[#EDD9CC]! transition inline-block' href="./contact">Contact</a>
  </nav>

      <TargetCursor 
        spinDuration={2}
        hideDefaultCursor
        parallaxOn
        hoverDuration={0.2}
      />

      </header>
  )
}

export default Nav
