import Bouton from '../ui/bouton'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import PersonneIcon from '../Icon/personne-icon'
import { Link } from 'react-router-dom'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  // Test pour savoir si l'utilisateur est connecté

  const { isLogged, loading, logout } = useAuth()

  // --- Logout ---

  const handleLogout = async () => {
    await logout()  
  }

  // --- User Button ---

  let userbutton

  if (loading) {
    userbutton = null
  } else if (!isLogged) {
    userbutton = (
      <div className="nav__auth">
        <Bouton variant="secondary" as={Link} to="/login">
          Login
        </Bouton>
        <Bouton variant="primary" as={Link} to="/signup">
          Sign Up
        </Bouton>
      </div>
    )
  } else {
    userbutton = (
      <div className="nav__auth">
        <div className="nav__profile">
          <Bouton variant="secondary" as="a">
            <PersonneIcon /> Compte
          </Bouton>
          <div className="nav__dropdown">
            <Link to="/profil" className="nav__dropdown-link nav__dropdown-link--profil">
              Profil
            </Link>
            <a
              onClick={() => {
                handleLogout()
              }}
              className="nav__dropdown-link nav__dropdown-link--logout"
            >
              Logout
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="navcontainer">
      <header className="nav" id="nav">
        <a href="#home" className="nav__logo" onClick={closeMenu}>
          <span className="nav__logo-text">Nolhan</span>
          <span className="nav__logo-accent">Dev</span>
          <span className="nav__logo-text">.</span>
        </a>

        <button
          type="button"
          className={`nav__burger ${isOpen ? 'nav__burger--open' : ''}`}
          aria-label="Ouvrir le menu"
          aria-expanded={isOpen}
          aria-controls="nav-menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          className={`nav__menu ${isOpen ? 'nav__menu--open' : ''}`}
          id="nav-menu"
        >
          <a href="#apropos" className="nav__link" onClick={closeMenu}>
            À Propos
          </a>
          <a href="#services" className="nav__link" onClick={closeMenu}>
            Mes Services
          </a>
          <a href="#stack" className="nav__link" onClick={closeMenu}>
            Stack
          </a>
          <a href="#parcours" className="nav__link" onClick={closeMenu}>
            Parcours
          </a>
          <a href="#projets" className="nav__link" onClick={closeMenu}>
            Projets
          </a>
          <a href="#contact" className="nav__link" onClick={closeMenu}>
            Contact
          </a>

          <div className="nav__menu-auth">{userbutton}</div>
        </nav>

        {userbutton}
      </header>
    </div>
  )
}
