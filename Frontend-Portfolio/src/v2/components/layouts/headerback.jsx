import ArrowLeftIcon from '../Icon/arrowleft-icon'
import { Link } from 'react-router-dom'

export default function HeaderBack() {
  return (
    <div className="header-back">
      <Link className="header-back__nav" to="/">
        <ArrowLeftIcon /> <span>Retourner au site</span>
      </Link>
    </div>
  )
}
