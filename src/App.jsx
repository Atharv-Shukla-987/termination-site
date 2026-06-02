import React from 'react'
import Home from './Pages/Home.jsx';
import FAQs from './Pages/Faqs.jsx';
import Contact from './Pages/Contact.jsx';
import { BrowserRouter, Route, Routes } from 'react-router-dom';



const App = () => {
  return (
    <BrowserRouter>                  

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/faqs' element={<FAQs/>}/>
      <Route path='/contact' element={<Contact/>}/>
    </Routes>
    
    </BrowserRouter>
    
  )
}

export default App
