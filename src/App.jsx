import { useState } from 'react'
import Home from '../public/pages/home/Home'
import './App.css'
import { HashRouter, Routes, Route } from 'react-router-dom';
import Calc from '../public/pages/calc/Calc'

import Bmi from '../public/pages/bmi calc/Bmi'

function App() {
  const [count, setCount] = useState(0)

  return (
    <HashRouter>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path="/Calc" element={<Calc />} />
        <Route path="/Bmi" element={<Bmi />} />
      
      </Routes>
    </HashRouter>
  )
}

export default App
