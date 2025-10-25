import Home from './pages/Home'
import Recipe from './pages/Recipe'

import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Favourite from './pages/Favourite'


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipe/:id" element={<Recipe />} />
          <Route path="/favourites" element={<Favourite />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
