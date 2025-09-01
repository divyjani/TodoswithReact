import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todos from './components/Todos'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import SearchTodos from './components/SearchTodos'
function App() {
 

  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Todos />} />
        {/* Add more routes here if needed */}
         <Route path="/search" element={<SearchTodos />} />
      </Routes>
    </Router>
  
     
    </>
  )
}

export default App
