import React from 'react'
import Home from './Pages/Home.jsx'
import TargetCursor from './Components/TargetCursor.jsx'

const App = () => (
  <>
    <Home />
    {/* One global targeting cursor for the whole page (desktop only). */}
    <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn hoverDuration={0.2} />
  </>
)

export default App
