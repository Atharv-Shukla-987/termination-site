import React from 'react'

const Nav = () => {
  return (
    <header className='absolute top-0 left-0 flex items-center justify-between w-full text-5xl select-none'>
      <a href='https://hackclub.com/'>
        <img src="../public/hclogo.png" alt="Logo" className='ml-1 h-[15vh] transition hover:rotate-[18deg] '/>
      </a>
    
  <nav className="gap-4 ">
    <a className='mx-4 hover:scale-[1.2] hover:text-[#EDD9CC]! transition inline-block ' href="">FAQs</a>
    <a className='mx-4 hover:scale-[1.2] hover:text-[#EDD9CC]! transition inline-block' href="">Help</a>
  </nav>

      </header>
  )
}

export default Nav
