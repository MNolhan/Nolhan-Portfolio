import CardParcours from '../components/ui/card_parcours'

export default function Parcours() {
  return (
    <div className="container container-section" id="parcours">
      <div className="parcours">
        <div className="parcours__header">
          <h2 className="parcours__label">- Parcours</h2>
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
            date="2023 - 2026"
            title="Bachelor Ingénierie du Web"
            sub="ESGI Nantes"
            description="Deux ans de tronc commun pour les bases du développement (algorithmique, programmation orientée objet, bases de données), puis une 3e année de spécialisation en développement web full-stack, avec des projets en équipe."
          />
          <CardParcours
            date="2024 - 2026"
            title="Développeur d'applications métier"
            sub="SKF Saint-Cyr-sur-Loire"
            description="Alternance en développement d'applications métier low-code, au service d'un environnement industriel, automatisation de processus internes et intégration avec les systèmes existants."
          />
          <CardParcours
            date="2026"
            title="Mastère Ingénierie du Web"
            sub="4e année à l'ESGI"
            description="Mastère en alternance orienté développement full-stack, mis en pause faute de contrat. Je recherche une alternance pour reprendre ce cursus en septembre 2027."
          />
          <CardParcours
            date="2027"
            title="Développeur freelance"
            sub="NolhanDev"
            description="Lancement de mon activité de développeur freelance : création de sites web pour les artisans et les petites entreprises, de la maquette à la mise en ligne."
          />

        </div>
      </div>
    </div>
  )
}
