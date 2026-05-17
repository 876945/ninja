import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Links } from './components/Links'
import { Footer } from './components/Footer'
import './App.css'

const App = () => {
  return (
    <>
     <Navbar />
     <Hero />
     <Links />
     <Footer />
    </>
  )
}

export default App
