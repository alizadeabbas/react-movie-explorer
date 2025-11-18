import React from 'react'
import './index.css'

const Header = () => {
  return (
    <header className='header'>
      <p className="header-pill">TMDB · Movie Explorer</p>
      <h1 className="header-title">Discover movies in style</h1>
      <p className="header-subtitle">
        Search, explore and check ratings with a clean modern UI.
      </p>
    </header>
  )
}

export default Header;
