'use client'
import FadeIn from '@/components/FadeIn'
import { motion } from 'framer-motion'
import Link from 'next/link'

const projets = [
  {
    id: 1,
    client: 'Thomas L.',
    niche: 'IA & Automatisation',
    tag: 'YouTube · TikTok',
    result: '+320% de vues en 6 semaines',
    desc: 'Passage de 2 à 6 shorts par semaine. Création d\'un système de recyclage des longs formats. Sous-titres animés et graphiques Make/Zapier.',
    color: 'var(--teal-400)',
  },
  {
    id: 2,
    client: 'Marie C.',
    niche: 'Créateurs IA',
    tag: 'Instagram · Pinterest',
    result: '30k → 68k abonnés en 4 mois',
    desc: 'Assemblage rythmique des assets Midjourney. Bibliothèque de templates personnalisés. Sound design cohérent sur toutes les vidéos.',
    color: 'var(--teal-200)',
  },
  {
    id: 3,
    client: 'Samia A.',
    niche: 'Personal Branding',
    tag: 'LinkedIn · Reels',
    result: '3 clients signés via LinkedIn vidéo',
    desc: 'Stratégie de contenu LinkedIn + montage pro de courtes interviews. Calendrier éditorial mensuel. Automatisation des relances.',
    color: 'var(--teal-600)',
  },
  {
    id: 4,
    client: 'Kevin D.',
    niche: 'IA & Automatisation',
    tag: 'YouTube',
    result: '1 tuto/sem → 4 tutos/sem',
    desc: 'Découpage de sessions d\'enregistrement en plusieurs tutos. Annotations, zooms UI, sous-titres techniques. Charte graphique Make.',
    color: 'var(--teal-100)',
  },
  {
    id: 5,
    client: 'Romain B.',
    niche: 'Créateurs IA',
    tag: 'YouTube Shorts · TikTok',
    result: '0 → 22k abonnés en 3 mois',
    desc: 'Phase de lancement. 5 shorts par semaine sur les nouveaux outils Sora et Runway. Identité visuelle construite de zéro.',
    color: 'var(--teal-400)',
  },
  {
    id: 6,
    client: 'Laura D.',
    niche: 'Personal Branding',
    tag: 'LinkedIn',
    result: 'Taux d\'engagement ×2,8',
    desc: 'Refonte complète du format vidéo LinkedIn. Hooks percutants, rythme de coupe rapide, sous-titres haute lisibilité.',
    color: 'var(--teal-200)',
  },
]

const process = [
  { step: '01', title: 'Brief initial', desc: 'On cadre votre niche, vos objectifs et votre rythme cible. 30 minutes.' },
  { step: '02', title: 'Vidéo test', desc: 'Je monte une première vidéo offerte. Vous voyez le rendu avant de vous engager.' },
  { step: '03', title: 'Onboarding', desc: 'Mise en place du calendrier, du workflow et de l\'espace partagé. 48h.' },
  { step: '04', title: 'La machine tourne', desc: 'Vous enregistrez ou générez. Je monte, livre, relance. La publication est pilotée.' },
]

export default function Projets() {
  return (
    <div style={{ paddingTop: '100px' }}>

      {/* Header */}
      <section style={{ padding: '6rem 2rem 4rem', maxWidth: '1100px', margin: '0 auto' }}>
        <FadeIn>
          <p style={{ fontSize: '12px', letterSpacing: '0.12em', color: 'var(--accent)', fontWeight: 600, marginBottom: '1rem' }}>PROJETS</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1.08, marginBottom: '1.5rem' }}>
            Des résultats,<br />
            <em style={{ color: 'var(--accent)' }}>pas des promesses.</em>
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', fontSize: '1.1rem', lineHeight: 1.7 }}>
            Créateurs IA, consultants, personal brands — voici ce que la régularité produit quand elle est pilotée.
          </p>
        </FadeIn>
      </section>

      {/* Placeholder */}
      <section style={{ padding: '2rem 2rem 8rem', maxWidth: '1100px', margin: '0 auto' }}>
        <FadeIn>
          <div style={{
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            padding: '5rem 2rem',
            textAlign: 'center',
            background: 'var(--bg-2)',
          }}>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Cas d&apos;études à venir cette semaine.
            </p>
          </div>
        </FadeIn>
      </section>

      {/* Process */}
      <section style={{
        padding: '8rem 2rem',
        borderTop: '1px solid var(--border)',
        maxWidth: '1100px', margin: '0 auto',
      }}>
        <FadeIn>
          <p style={{ fontSize: '12px', letterSpacing: '0.12em', color: 'var(--accent)', fontWeight: 600, marginBottom: '1rem' }}>PROCESSUS</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '4rem' }}>
            Comment on démarre.
          </h2>
        </FadeIn>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2rem',
        }}>
          {process.map((s, i) => (
            <FadeIn key={s.step} delay={i * 0.1}>
              <div>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: '3rem',
                  color: 'var(--border-2)', marginBottom: '1rem', lineHeight: 1,
                }}>{s.step}</div>
                <h3 style={{ fontWeight: 600, fontSize: '17px', marginBottom: '0.75rem' }}>{s.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '6rem 2rem', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
        <FadeIn>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '1rem' }}>
            Votre projet, ensuite ?
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Vidéo test offerte. Sans engagement.</p>
          <Link href="/contact" style={{
            display: 'inline-block', padding: '14px 36px',
            background: 'var(--accent)', color: '#fff',
            borderRadius: 'var(--radius-sm)', fontWeight: 600,
            transition: 'all var(--transition)',
          }} className="btn-primary">
            Démarrer maintenant →
          </Link>
        </FadeIn>
      </section>

      <style>{`
        .projet-card:hover { border-color: var(--border-2) !important; background: var(--surface) !important; transform: translateY(-2px); }
        .btn-primary:hover { background: var(--teal-600) !important; }
      `}</style>
    </div>
  )
}
