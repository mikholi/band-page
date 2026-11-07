import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Navbar from './components/Navbar'
import MusicPlayer from './components/Musicplayer'
import Band from './components/Band'
import Footer from './components/Footer'

function App() {

  return (
  <>
    <Navbar />
    <main className="page-content">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/music" element={<MusicPlayer />} />
      <Route path="/band" element={<Band />} />
    </Routes>
  </main>
  <Footer />
  </>
    
  )
}

export default App
