import CardApropos from '../components/ui/card_apropos'
import { useState, useEffect } from 'react'

const API_URL = import.meta.env.VITE_API_URL

export default function Apropos() {
  // -- Count Project

  const [count, setCount] = useState('')
  let projets

  useEffect(() => {
    fetch(`${API_URL}/projects/count`, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((data) => setCount(data.count))
      .catch(() => setCount('-'))
  }, [])

  if (count > 1) {
    projets = 'Projets réalisés'
  } else {
    projets = 'Projet réalisé'
  }

  // -- Count Stack

  const [countStack, setCountStack] = useState('')
  let stacks

  useEffect(() => {
    fetch(`${API_URL}/stacks/count`, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((data) => setCountStack(data.count))
      .catch(() => setCountStack('-'))
  }, [])

  if (countStack > 1) {
    stacks = 'Technologies'
  } else {
    stacks = 'Technologie'
  }

  // -- Years of Experience

  const startDate = new Date('2023-10-01')
  const today = new Date()

  let yearsExperience = today.getFullYear() - startDate.getFullYear()

  if (
    today.getMonth() < startDate.getMonth() ||
    (today.getMonth() === startDate.getMonth() &&
      today.getDate() < startDate.getDate())
  ) {
    yearsExperience--
  }

  let message

  if (yearsExperience > 1) {
    message = "Années d'expériences"
  } else {
    message = "Année d'expérience"
  }

  return (
    <div className="container container-section" id="apropos">
      <div className="apropos__header">
        <h2 className="apropos__label">- À Propos</h2>
        <p className="apropos__title">
          {' '}
          Je rends <span className="apropos__title-accent">simple</span> ce qui
          est <br></br> complexe à construire.
        </p>
      </div>

      <div className="apropos__content">
        <div className="apropos__left">
          <p className="apropos__description">
            Développeur{' '}
            <strong className="apropos__strong">full-stack</strong>, j'aime suivre
            un projet{' '}
            <strong className="apropos__strong">de la maquette jusqu'à la mise en production</strong> :
            interface, back-end, base de données et déploiement, avec une attention
            constante portée à la qualité du code.<br></br>
            <br></br>
            Je me forme au{' '}
            <strong className="apropos__strong">DevOps</strong> (Docker, Linux,
            CI/CD), que je mets en pratique sur ce portfolio, et je m'intéresse de
            près aux{' '}
            <strong className="apropos__strong">agents IA</strong>. Un bon produit
            ne se limite pas à fonctionner : il doit être clair, rapide et agréable
            à utiliser.
            <br></br>
            <br></br>
            Curieux et perfectionniste, j'aime relever des défis techniques et j'ai
            envie de travailler en équipe aux côtés de développeurs expérimentés, sur
            des projets qui demandent de la réflexion et de l'architecture.
          </p>
        </div>
        <div className="apropos__right">
          <CardApropos Description={projets}>{count}</CardApropos>
          <CardApropos Description={message}>{yearsExperience}</CardApropos>
          <CardApropos Description={stacks}>{countStack}</CardApropos>
          <CardApropos variant="red" Description="Full-Stack">
            Focus
          </CardApropos>
        </div>
      </div>
    </div>
  )
}
