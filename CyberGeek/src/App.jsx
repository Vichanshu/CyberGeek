import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { GridScan } from './components/GridScan.jsx'
import Navbar from './components/Navbar.jsx'


function App() {
  return (
    <>
      <div className='bg-black w-full h-screen relative'>
      <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
      <GridScan
        sensitivity={0.001}
        lineThickness={1}
        linesColor="#000000"
        gridScale={0.1}
        scanColor="#FF9FFC"
        scanOpacity={0.2}
        enablePost
        bloomIntensity={0.6}
        chromaticAberration={0.002}
        noiseIntensity={0.01}
        style={{ width: '100%', height: '100%' }}
        className="absolute z-0 inset-0"
      />
    </div>
      <div className='absolute top-10 left-1/2 -translate-x-1/2 '>
        <Navbar />
      </div>

      </div>
    </>
  )
}

export default App
