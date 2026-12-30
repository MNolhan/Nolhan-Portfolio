import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import HeaderBack from '../components/layouts/headerback'
import confetti from 'canvas-confetti'
import Bouton from '../components/ui/bouton.jsx'
import Loader from '../components/ui/loader.jsx'

const API_URL = import.meta.env.VITE_API_URL

export default function Signup() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [firstname, setFirstname] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [submit, ISSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    ISSubmitting(true)

    const rect = e.nativeEvent.submitter.getBoundingClientRect()

    try {
      const response = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, firstname, email, password }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage(data.message)
        setMessageType('success')
        confetti({
          particleCount: 100,
          spread: 70,
          origin: {
            x: (rect.left + rect.width / 2) / window.innerWidth,
            y: (rect.top + rect.height / 2) / window.innerHeight,
          },
        })
        setName('')
        setFirstname('')
        setEmail('')
        setPassword('')
        setTimeout(() => {
          navigate('/login')
        }, 1000)
        return
      } else {
        setPassword('')
        setMessage(data.message)
        setMessageType('error')
      }
    } catch (error) {
      console.error('Erreur lors de l\'inscription:', error)
      setMessage('Impossible de contacter le serveur.')
      setMessageType('error')
    } finally {
      ISSubmitting(false)
    }
  }

  return (
    <>
      <Loader />
      <title>NolhanDev - Inscription</title>
      <div className="authcontainer">
        <HeaderBack />
        <div className="container container-page--auth">
          <div className="signup">
            <div className="signup__content">
              <h2 className="signup__logo">
                Nolhan<span className="signup__logo-accent">Dev</span>.
              </h2>
              <h1 className="signup__title">
                Bienvenue sur mon <span className="signup__title-accent">site</span>
                .
              </h1>
              <p className="signup__subtitle">
                Veuillez créer un compte pour continuer.
              </p>

              <form className="signup__form" onSubmit={handleSubmit}>
                <div className="signup__group">
                  <label htmlFor="firstname" className="signup__label">
                    Prénom
                  </label>
                  <input
                    type="text"
                    id="firstname"
                    name="firstname"
                    className="signup__input"
                    placeholder="Entrez votre prénom"
                    value={firstname}
                    onChange={(e) => setFirstname(e.target.value)}
                    required
                  />
                </div>

                <div className="signup__group">
                  <label htmlFor="name" className="signup__label">
                    Nom
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="signup__input"
                    placeholder="Entrez votre nom"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="signup__group">
                  <label htmlFor="email" className="signup__label">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="signup__input"
                    placeholder="Entrez votre email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="signup__group">
                  <label htmlFor="password" className="signup__label">
                    Mot de passe
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    className="signup__input"
                    placeholder="Entrez votre mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <div className="signup__show-password">
                    <input
                      type="checkbox"
                      id="showPassword"
                      onChange={(e) => setShowPassword(e.target.checked)}
                    />
                    <label
                      htmlFor="showPassword"
                      className="signup__label--password"
                    >
                      Afficher le mot de passe
                    </label>
                  </div>
                </div>

                <Bouton type="submit" disabled={submit} variant="primary">
                  S'inscrire
                </Bouton>

              </form>

              {message && <p className={`signup__message signup__message--${messageType}`}>{message}</p>}
              
              <p className="signup__switch">
                Déjà un compte ?{' '}
                <a className="signup__switch-accent" href="/login">
                  Se connecter
                </a>
              </p>

              <Link className="signup__legal" to="/info-legale">
                Voir les infos légales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
