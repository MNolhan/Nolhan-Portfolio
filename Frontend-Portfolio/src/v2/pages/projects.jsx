import { useEffect, useState } from 'react'
import CardProject from '../components/ui/card_project'
import PlusIcon from '../components/Icon/plus-icon'
import { useAuth } from '../context/AuthContext.jsx'
import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

export default function Projects() {
  const [message, setMessage] = useState('')

  // Test pour savoir si l'utilisateur est connecté

  const { isAdmin } = useAuth()

  // Lire les Projets

  const [projects, setProjects] = useState([])

  useEffect(() => {
    setMessage('Chargement des projets...')

    const fetchProjects = async () => {
      try {
        const response = await fetch(`${API_URL}/projects`, {
          method: 'GET',
        })
        const data = await response.json()

        if (response.ok) {
          setProjects(data)
          setMessage('Aucun projet trouvé pour cette catégorie')
        } else {
          setMessage('Erreur lors du chargement des projets')
        }
      } catch (error) {
        setMessage('Impossible de contacter le serveur')
        console.error('Erreur lors de la récupération des projets :', error)
      }
    }

    fetchProjects()
  }, [])

  // Filtrer les Projets

  const [filter, setFilter] = useState('all')

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter)
  }

  return (
    <div className="container container-section" id="projets">
      <div className="projects">
        <div className="projects__header">
          <h2 className="projects__label">- Projets</h2>
          <p className="projects__title">
            Une sélection de mes{' '}
            <span className="projects__title-accent">réalisations</span>.
          </p>
        </div>

        <div className="projects__toolbar">
          <div className="projects__filter">
            <button
              className={`projects__toolbar-button ${filter === 'all' ? 'active' : ''}`}
              onClick={() => handleFilterChange('all')}
            >
              Tous
            </button>
            <button
              className={`projects__toolbar-button ${filter === 'Full-stack' ? 'active' : ''}`}
              onClick={() => handleFilterChange('Full-stack')}
            >
              Full-stack
            </button>
            <button
              className={`projects__toolbar-button ${filter === 'Front-end' ? 'active' : ''}`}
              onClick={() => handleFilterChange('Front-end')}
            >
              Front-end
            </button>
            <button 
              className={`projects__toolbar-button ${filter === 'Développement Application' ? 'active' : ''}`}
              onClick={() => handleFilterChange('Développement Application')}
            >
              Mobile
            </button>
          </div>
          {isAdmin && (
            <Link to="/projects/new" className="projects__toolbar-button projects__add"><PlusIcon /></Link>
          )}
        </div>

        <div className="projects__cards">
          {projects
            .filter((project) => filter === 'all' || project.type === filter)
            .map((project) => (
              <CardProject
                key={project.id}
                id={project.id}
                github_url={project.github_url}
                live_url={project.live_url}
                type={project.type}
                title={project.name}
                description={project.description}
              />
            ))}
          {projects.filter(
            (project) => filter === 'all' || project.type === filter
          ).length === 0 && (
            <p className="projects__message">{message}</p>
          )}
        </div>
      </div>
    </div>
  )
}
