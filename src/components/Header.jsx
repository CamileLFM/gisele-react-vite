import React, { useState } from 'react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="header">
      <div className="container">
        <div className="nav-brand">
          <img src="/logo.jpg" alt="Gisele Galvão" className="logo" />
          <span className="brand-text">Gisele Galvão</span>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            <li><button onClick={() => scrollToSection('hero')} className="nav-link">Início</button></li>
            <li><button onClick={() => scrollToSection('portfolio')} className="nav-link">Portfolio</button></li>
            <li><button onClick={() => scrollToSection('services')} className="nav-link">Serviços</button></li>
            <li><button onClick={() => scrollToSection('testimonials')} className="nav-link">Depoimentos</button></li>
            <li><button onClick={() => scrollToSection('contact')} className="nav-link">Contato</button></li>
          </ul>
        </nav>

        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Header