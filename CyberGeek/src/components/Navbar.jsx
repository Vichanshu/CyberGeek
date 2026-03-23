import React from 'react'
import { NavLink } from 'react-router-dom'
function Navbar() {
  return (
    <>
        <div className='flex items-center justify-center w-md gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-2'>
            <NavLink
              className={({ isActive }) =>
                `px-3 py-1 rounded-md transition-all duration-300 ${isActive ? 'bg-white/20 text-white shadow-lg' : 'text-white hover:bg-white/10'}`
              }
              to="/"
            >
              Home
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `px-3 py-1 rounded-md transition-all duration-300 ${isActive ? 'bg-white/20 text-white shadow-lg' : 'text-white hover:bg-white/10'}`
              }
              to="/About"
            >
              About
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `px-3 py-1 rounded-md transition-all duration-300 ${isActive ? 'bg-white/20 text-white shadow-lg' : 'text-white hover:bg-white/10'}`
              }
              to="/Rules"
            >
              Rules
            </NavLink>
        </div>

    </>
  )
}

export default Navbar