import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddPet from './components.jsx/AddPet'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SearchPet from './components.jsx/SearchPet'
import DeletePet from './components.jsx/DeletePet'
import ViewAll from './components.jsx/ViewAll'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      
      <Routes>

      <Route path='/' element={<AddPet/>} />
      <Route path='/search' element={<SearchPet/>} />
      <Route path='/delete' element={<DeletePet/>} />
      <Route path='/view' element={<ViewAll/>} />

      </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
