import LinkedinIcon from '../Icon/linkedin-icon'
import GithubIcon from '../Icon/github-icon'
import MailIcon from '../Icon/mail-icon'
import ArrowUpIcon from '../Icon/arrowup-icon'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <div className="footercontainer">
      <footer className="footer" id="footer">
        <div className="footer__credit">
          <div className="footer__credit-logo">
            <span className="footer__credit-text">Nolhan</span>
            <span className="footer__credit-accent">Dev</span>
            <span className="footer__credit-text">. - © 2026</span>
          </div>
        </div>

        <div className="footer__social">
          <a
            href="https://www.linkedin.com/in/nolhan-marteau/"
            className="footer__social-link"
          >
            <LinkedinIcon />
          </a>
          <a href="https://github.com/MNolhan" className="footer__social-link">
            <GithubIcon />
          </a>
          <a href="mailto:contact@nolhandev.fr" className="footer__social-link">
            <MailIcon />
          </a>
        </div>

        <div className="footer__nav">
          <Link to="/info-legale" className="footer__nav-link">
             Infos légales
          </Link>
          <a href="#" className="footer__nav-link">
            Haut de page <ArrowUpIcon />
          </a>
        </div>
      </footer>
    </div>
  )
}
