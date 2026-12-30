import ArrowLeftIcon from '../Icon/arrowleft-icon'
import { Link } from 'react-router-dom'

export default function HeaderBack() {
  return (
    <div className="header-back">
      <Link className="header-back__nav" to="/">
        <ArrowLeftIcon /> <span>Retourner au site</span>
      </Link>
      <a href="#" className="header-back__logo">
          <span className="nav__logo-text">Nolhan</span>
          <span className="nav__logo-accent">Dev</span>
          <span className="nav__logo-text">.</span>
      </a>
    </div>
  )
}
