import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import Navbar from './Navbar'

const Header = () => {
  return (
    <header className='max-padd-container flexBetween py-4'>
      <Link to='/' className='flexCenter gap-2'>
        <img src={logo} alt='' className='h-7' />
        <span className='bold-22 text-secondary'>Bacala</span>
      </Link>
      <Navbar />
    </header>
  )
}

export default Header
