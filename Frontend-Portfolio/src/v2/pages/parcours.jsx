import CardParcours from '../components/ui/card_parcours'

export default function Parcours() {
  return (
    <div className="container--small" id="parcours">
      <div className="parcours">
        <div className="parcours__header">
          <span className="parcours__label">- Parcours</span>
          <p className="parcours__title">
            {' '}
            Mon parcours dans{' '}
            <span className="parcours__title-accent">l'informatique</span>.
          </p>
          <p className="parcours__intro">
            Voici un aperçu de mon parcours académique et professionnel dans le
            domaine de l'informatique.
          </p>
        </div>

        <div className="parcours__timeline">
          <hr className="parcours__divider"></hr>

          <CardParcours
            date="2023 - 2025"
            title="Tronc commun informatique"
            sub="1re & 2e année à l'ESGI"
            description="Formation aux fondamentaux du développement informatique : algorithmique, programmation orientée objet, bases de données et premiers projets web en groupe."
          />
          <CardParcours
            date="2024 - 2026"
            title="Développeur d'applications métier"
            sub="SKF Saint-Cyr-sur-Loire"
            description="Alternance en développement d'applications métier low-code, au service d'un environnement industriel, automatisation de processus internes et intégration avec les systèmes existants."
          />
          <CardParcours
            date="2025 - 2026"
            title="Spécialisation Ingénierie du Web"
            sub="3e année à l'ESGI"
            description="Spécialisation en développement web full-stack : architectures modernes, frameworks front-end et back-end, méthodologies de gestion de projet."
          />
          <CardParcours
            date="2026 - 2026"
            title="Mastère Ingénierie du Web"
            sub="4e année à l'ESGI"
            description="Mastère en alternance orienté développement full-stack, mis en pause faute de contrat. Je recherche une alternance pour reprendre ce cursus en septembre 2027."
          />
        </div>
      </div>
    </div>
  )
}
