import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import MusicPlayer from './components/Musicplayer'
import Band from './components/Band'

function App() {

  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Hero />} />
      <Route path="/music" element={<MusicPlayer />} />
      <Route path="/band" element={<Band />} />
    </Routes>
    </>
  )
}

export default App
