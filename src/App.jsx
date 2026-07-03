import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import MusicPlayer from './components/Musicplayer'

function App() {

  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Hero />} />
      <Route path="/music" element={<MusicPlayer />} />
    </Routes>
    </>
  )
}

export default App
