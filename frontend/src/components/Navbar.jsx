import React from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
]

const Navbar = () => {
  return (
    <nav className='flex gap-8'>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) => `medium-15 ${isActive ? 'active-link' : ''}`}
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default Navbar
