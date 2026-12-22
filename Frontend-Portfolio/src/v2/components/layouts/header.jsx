import Bouton from '../ui/bouton'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import PersonneIcon from '../Icon/personne-icon'
import BoxArrowRightIcon from '../Icon/Boxarrownright-icon.jsx'
import ChevronUpIcon from '../Icon/chevronup-icon.jsx'
import FileTextIcon from '../Icon/filetext-icon.jsx'
import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

const NotLogged = () => {
    return (
      <>
      <Bouton variant="secondary" as={Link} to="/login">
        Se connecter
      </Bouton>
      </>
    )
  }

const Logged = () => {
  const { user, logout, isAdmin, refreshUser } = useAuth()
  const initials = `${user?.firstname?.[0] ?? ''}${user?.name?.[0] ?? ''}`.toUpperCase()
  const identity = `${user?.firstname} ${user?.name}`

  const handleDeleteAccount = async () => {
    try {
      const response = await fetch(`${API_URL}/users`, {
        method: 'DELETE',
        credentials: 'include',
        body: JSON.stringify({userId: user.id}),
      })

      if (response.ok) {
        await logout()
      }

    } catch (error) {
      console.error('Erreur lors de la suppression du compte :', error)
    }
  }

  return (
    <>
      <div className="nav__profile-trigger">
        <Bouton variant="secondary" as="a">
          {user?.firstname}
          <span className="nav__chevron">
            <ChevronUpIcon />
          </span>
        </Bouton>
      </div>
      <div className="nav__dropdown">

        <div className="nav__dropdown--header">
          <div className="nav__dropdown--user">
            <span className="nav__dropdown--initials">{initials}</span>
            <div className="nav__dropdown--info">
              <span className="nav__dropdown--name">{identity}</span>
              <span className="nav__dropdown--email">{user?.email}</span>
            </div>
          </div>
          <div className="nav__dropdown--role">
            <span className={`nav__dropdown-role nav__dropdown-role--${user?.role}`}>{user?.role}</span>
          </div>
        </div>

        <div className="nav__dropdown--links">
          <Link to="/profil" className="nav__dropdown-link nav__dropdown-link--profil">
            <PersonneIcon/>
            Mon profil
          </Link>
          {isAdmin && (
            <Link to="https://devis.nolhandev.fr" className="nav__dropdown-link nav__dropdown-link--devis" target="_blank" rel="noopener noreferrer">
              <FileTextIcon/>
              Générer un devis
            </Link>
          )}
          <a
            onClick={() => {
              logout()
            }}
            className="nav__dropdown-link nav__dropdown-link--logout"
          >
            <BoxArrowRightIcon />
            Se déconnecter
          </a>
          <a
            onClick={() => {
              handleDeleteAccount()
            }}
            className="nav__dropdown-link nav__dropdown-link--delete"
          >
            <PersonneIcon/>
            Supprimer le compte
          </a>
        </div>

      </div>
    </>
  )
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  const { isLogged, loading } = useAuth()

  // --- User Button ---

  let userbutton

  if (loading) {
    userbutton = null
  } else if (!isLogged) {
    userbutton = (
      <div className="nav__auth">
        <NotLogged />
      </div>
    )
  } else {
    userbutton = (
      <div className="nav__auth">
        <div className="nav__profile">
          <Logged />
        </div>
      </div>
    )
  }

  return (
    <div className="navcontainer">
      <header className="nav" id="nav">
        <a href="#" className="nav__logo" onClick={closeMenu}>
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
          <div className="nav__menu-inner">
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
          </div>
        </nav>

        {userbutton}
      </header>
    </div>
  )
}
