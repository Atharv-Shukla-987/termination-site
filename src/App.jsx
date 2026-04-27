import React from 'react'
import Bg from './Components/Bg'
import DecryptedText from './Components/Decryptedtext.jsx'
import TargetCursor from './Components/TargetCursor.jsx';
import Nav from './Components/Nav.jsx';



const App = () => {
  return (
    <div className='relative'>
      <TargetCursor 
        spinDuration={2}
        hideDefaultCursor
        parallaxOn
        hoverDuration={0.2}
      />
      <Bg/>
      <Nav/>
      <div className="relative z-10 flex items-center justify-center h-screen">
        <Robot />
      </div>
    </div>
  )
}

export default App
