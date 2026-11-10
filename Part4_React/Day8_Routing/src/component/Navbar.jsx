import React from 'react'
import { NavLink } from 'react-router';

export const Navbar = () => {
  return (
    <nav>
        <NavLink  className="p-4" to='/' end>Home</NavLink>
        <NavLink  className="p-4" to='/contact' end>Contact</NavLink>
        <NavLink  className="p-4" to='/about' end>About</NavLink>
    </nav>
  )
}
