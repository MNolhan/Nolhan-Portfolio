import CardApropos from '../components/ui/card_apropos'
import { useState, useEffect, useRef } from 'react'

const API_URL = import.meta.env.VITE_API_URL

function Mots({ children }) {
  return children
    .split(/(\s+)/)
    .map((mot, i) => (mot.trim() ? <span key={i}>{mot}</span> : mot))
}

export default function Apropos() {

  // -- Animation Description
  
  const descriptionRef = useRef(null)

  useEffect(() => {
    const p = descriptionRef.current
    const mots = p.querySelectorAll('span')

    function animer() {
      const pos = p.getBoundingClientRect()
      const ecran = window.innerHeight
      const avancement = (ecran * 0.8 - pos.top) / (pos.height * 0.1 + ecran * 0.4)

      mots.forEach((mot, i) => {
        mot.classList.toggle('actif', i / mots.length < avancement)
      })
    }

    animer()
    window.addEventListener('scroll', animer)
    return () => window.removeEventListener('scroll', animer)
  }, [])

  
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
          <p className="apropos__description" ref={descriptionRef}>
            <Mots>Développeur</Mots>{' '}
            <strong><Mots>full-stack</Mots></strong>
            <Mots>, j'aime suivre un projet</Mots>{' '}
            <strong><Mots>de la maquette jusqu'à la mise en production</Mots></strong>{' '}
            <Mots>
              : interface, back-end, base de données et déploiement, avec une attention
              constante portée à la qualité du code.
            </Mots>
            <br />
            <br />
            <Mots>Je me forme au</Mots>{' '}
            <strong><Mots>DevOps</Mots></strong>{' '}
            <Mots>
              (Docker, Linux, CI/CD), que je mets en pratique sur ce portfolio, et je
              m'intéresse de près aux
            </Mots>{' '}
            <strong><Mots>agents IA</Mots></strong>
            <Mots>
              . Un bon produit ne se limite pas à fonctionner : il doit être clair, rapide
              et agréable à utiliser.
            </Mots>
            <br />
            <br />
            <Mots>
              Curieux et perfectionniste, j'aime relever des défis techniques et j'ai envie
              de travailler en équipe aux côtés de développeurs expérimentés, sur des
              projets qui demandent de la réflexion et de l'architecture.
            </Mots>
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
