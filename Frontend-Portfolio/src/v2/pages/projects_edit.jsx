import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import HeaderBack from '../components/layouts/headerback'
import Bouton from '../components/ui/bouton'
import Loader from '../components/ui/loader.jsx'

const API_URL = import.meta.env.VITE_API_URL

export default function UpdateProject() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [project, setProject] = useState(null)
  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [status, setStatus] = useState('')
  const [description, setDescription] = useState('')
  const [thumbnail, setThumbnail] = useState('')
  const [githubUrl, setGithubUrl] = useState('')
  const [liveUrl, setLiveUrl] = useState('')
  const [technologies, setTechnologies] = useState([])
  const [techInput, setTechInput] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  // -- Lecture du Projet

  useEffect(() => {
    if (!id) return

    const fetchProjectDetails = async () => {
      try {
        const response = await fetch(`${API_URL}/projects/${id}`)
        const data = await response.json()

        if (response.status === 404) {
          navigate('/Projet-non-trouve')
          return
        }

        if (response.ok) {
          setProject(data)
          setTechnologies(data.technologies ?? [])
          return
        }

        setMessage(data.message)
        setMessageType('error')

      } catch (error) {
        console.error(error)
        setMessage('Impossible de contacter le serveur.')
        setMessageType('error')
      }
    }

    fetchProjectDetails()
  }, [id])

  // -- Technologies

  const addTech = () => {
    if (techInput.trim() && !technologies.includes(techInput.trim())) {
      setTechnologies([...technologies, techInput.trim()])
      setTechInput('')
    }
  }

  const removeTech = (index) => {
    setTechnologies(technologies.filter((_,i) => i !== index))
  }

  // -- Modification du Projet

  const handleSubmit = async (e) => {
    e.preventDefault()

    const payload = {}

    if (name.trim()) payload.name = name.trim()
    if (type) payload.type = type
    if (status) payload.status = status
    if (description.trim()) payload.description = description.trim()
    if (thumbnail.trim()) payload.thumbnail = thumbnail.trim()
    if (githubUrl.trim()) payload.github_url = githubUrl.trim()
    if (liveUrl.trim()) payload.live_url = liveUrl.trim()
    payload.technologies = technologies

    try {
      const response = await fetch(`${API_URL}/projects/${id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage('Projet mis à jour avec succès !')
        setMessageType('success')
        setTimeout(() => {
          navigate(`/projects/${id}`)
        }, 1500)
        return
      }

      setMessage(data.message)
      setMessageType('error')

    } catch (error) {
      console.error('Erreur:', error)
      setMessage('Impossible de contacter le serveur.')
      setMessageType('error')
    }
  }

  return (
    <>
      <Loader />
      <title>NolhanDev - Modifier un projet</title>
      <div className="authcontainer">
        <HeaderBack />

        <div className="container container-page">
          <div className="update-project">
            <div className="update-project__header">
              <h1 className="update-project__title">
                Modifier le <span className="update-project__title-accent">projet</span>.
              </h1>
            </div>

            <form className="update-project__form" onSubmit={handleSubmit}>
              <section className="update-project__section">
                <h2 className="update-project__section-title">Informations</h2>

                <div className="update-project__group">
                  <label htmlFor="name" className="update-project__label">Nom du projet</label>
                  <input type="text" id="name" className="update-project__input" placeholder={project?.name || ''} value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div className="update-project__row">
                  <div className="update-project__group">
                    <label htmlFor="type" className="update-project__label">Type</label>
                    <select id="type" className="update-project__input" value={type} onChange={(e) => setType(e.target.value)}>
                      <option value="">{project?.type || 'Type'} (actuel)</option>
                      <option value="Développement Web">Développement Web</option>
                      <option value="Développement Application">Développement Application</option>
                      <option value="Autres">Autres</option>
                    </select>
                  </div>
                  <div className="update-project__group">
                    <label htmlFor="status" className="update-project__label">Statut</label>
                    <select id="status" className="update-project__input" value={status} onChange={(e) => setStatus(e.target.value)}>
                      <option value="">{project?.status || 'Statut'} (actuel)</option>
                      <option value="Terminé">Terminé</option>
                      <option value="En cours">En cours</option>
                      <option value="Archivé">Archivé</option>
                    </select>
                  </div>
                </div>

                <div className="update-project__group">
                  <label htmlFor="description" className="update-project__label">Description</label>
                  <textarea id="description" rows="5" className="update-project__input update-project__input--textarea" placeholder={project?.description || ''} value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
              </section>

              <section className="update-project__section">
                <h2 className="update-project__section-title">Liens et image</h2>

                <div className="update-project__media">
                  <div className="update-project__group update-project__group--grow">
                    <label htmlFor="thumbnail" className="update-project__label">Image de présentation (URL)</label>
                    <input type="text" id="thumbnail" className="update-project__input" placeholder={project?.thumbnail || ''} value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} />
                  </div>
                </div>

                <div className="update-project__row">
                  <div className="update-project__group">
                    <label htmlFor="github_url" className="update-project__label">Lien GitHub</label>
                    <input type="url" id="github_url" className="update-project__input" placeholder={project?.github_url || ''} value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} />
                  </div>
                  <div className="update-project__group">
                    <label htmlFor="live_url" className="update-project__label">Site en ligne</label>
                    <input type="url" id="live_url" className="update-project__input" placeholder={project?.live_url || ''} value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} />
                  </div>
                </div>
              </section>

              <section className="update-project__section">
                <h2 className="update-project__section-title">Technologies</h2>

                <div className="update-project__techs">
                  {technologies.map((tech, index) => (
                    <span key={index} className="update-project__tech">
                      {tech}
                      <button type="button" className="update-project__tech-remove" aria-label="Retirer" onClick={() => removeTech(index)}>X</button>
                    </span>
                  ))}
                </div>

                <div className="update-project__add">
                  <input
                    type="text"
                    id="techno"
                    className="update-project__input"
                    placeholder="Ajouter une technologie"
                    aria-label="Ajouter une technologie"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTech())}
                  />
                  <button type="button" className="update-project__add-button" onClick={addTech}>+ Ajouter</button>
                </div>
              </section>

              <div className="update-project__actions">
                <Bouton as={Link} to={`/projects/${project?.id}`} variant="secondary">
                  Annuler
                </Bouton>
                <Bouton type="submit" variant="primary">
                  Enregistrer les modifications
                </Bouton>
              </div>

              {message && <p className={`update-project__message update-project__message--${messageType}`}>{message}</p>}
              
            </form>
          </div>
        </div>
      </div>
    </>
  )
}