import CardServices from '../components/ui/card_services'
import Automatisation from '../components/Icon/automatisation-icon'
import Backend from '../components/Icon/backendapi-icon'
import Design from '../components/Icon/webdesign-icon'
import Developpement from '../components/Icon/devweb-icon'
import Optimisation from '../components/Icon/optimisation-icon'
import Mobile from '../components/Icon/mobiledev-icon'

export default function Services() {
  return (
    <div className="container container-section" id="services">
      <div className="services">
        <div className="services__header">
          <h2 className="services__label">- Mes Services</h2>
          <p className="services__title">
            {' '}
            Une expertise{' '}
            <span className="services__title-accent">complète</span>,<br></br>{' '}
            du design au déploiement.
          </p>
        </div>

        <div className="services__content">
          <CardServices
            type="Interface"
            icon={Design}
            title="Web Design"
            Description="Maquettes et interfaces claires, pensées pour vos visiteurs et adaptées à tous les écrans."
            variant="purple"
          />
          <CardServices
            type="Front-end"
            icon={Developpement}
            title="Développement Web"
            Description="Sites et applications web sur mesure, rapides, responsives et bien structurés."
            variant="red"
          />
          <CardServices
            type="API & Données"
            icon={Backend}
            title="Backend & API"
            Description="Bases de données et API REST sécurisées, avec gestion des comptes, prêtes à évoluer avec votre projet."
            variant="green"
          />
          <CardServices
            type="Qualité"
            icon={Optimisation}
            title="Optimisation"
            Description="Amélioration de la vitesse, du référencement et de l'accessibilité de votre site."
            variant="red-strong"
          />
          <CardServices
            type="DevOps"
            icon={Automatisation}
            title="Déploiement"
            Description="Mise en ligne de votre site avec Docker, nom de domaine et hébergement, pour qu'il reste en ligne et facile à mettre à jour."
            variant="amber"
          />
          <CardServices
            type="Intelligence artificielle"
            icon={Mobile}
            title="Agents IA"
            Description="Intégration d'assistants IA dans vos outils, pour répondre à vos clients ou automatiser vos tâches répétitives."
            variant="blue"
          />
        </div>
      </div>
    </div>
  )
}
