'use client'
import FadeIn from '@/components/FadeIn'
import Link from 'next/link'

const tiers = [
  {
    name: 'Basique',
    price: '1 000',
    desc: 'Pour démarrer avec un flux régulier.',
    items: [
      '8 vidéos montées / mois (shorts, reels)',
      'Sous-titres animés inclus',
      '1 révision par vidéo',
      'Livraison en 48h',
      'Calendrier de publication Notion ou Sheets',
    ],
    accent: false,
  },
  {
    name: 'Recommandé',
    price: '1 500',
    desc: 'La machine à contenu complète.',
    items: [
      '16 vidéos montées / mois',
      'Textes à l\'écran — hooks, chiffres clés',
      'Recyclage de longs formats en shorts',
      '2 révisions par vidéo',
      'Calendrier éditorial + suggestions de sujets',
      'Suivi des versions partagé',
      'Rapport mensuel de performance',
    ],
    accent: true,
  },
  {
    name: 'Premium',
    price: '2 500',
    desc: 'Pour les créateurs qui scalent.',
    items: [
      'Vidéos illimitées — jusqu\'à 5/semaine',
      'Montage long format YouTube (2/mois)',
      'Motion design & habillage graphique',
      'Automatisation des rappels de tournage',
      'Gestion des descriptions et légendes',
      'Veille hebdomadaire outils IA',
      'Suivi stratégique 30 min/semaine',
    ],
    accent: false,
  },
]

const douleurs = [
  { q: 'Je publie 2×/semaine, la concurrence publie 5×.', r: 'Avec SkyeFrames, vous passez à 5× sans toucher à la post-prod.' },
  { q: 'J\'ai essayé Fiverr. Résultat médiocre, 3 allers-retours.', r: 'Je connais la niche IA. Pas de brief à 3 pages. On démarre vite.' },
  { q: 'Mon contenu ne rend pas justice à mes assets IA.', r: 'Rythme, transitions, sound design — vos visuels méritent mieux.' },
]

export default function Services() {
  return (
    <div style={{ paddingTop: '100px' }}>

      {/* Header */}
      <section style={{ padding: '6rem 2rem 4rem', maxWidth: '1100px', margin: '0 auto' }}>
        <FadeIn>
          <p style={{ fontSize: '12px', letterSpacing: '0.12em', color: 'var(--accent)', fontWeight: 600, marginBottom: '1rem' }}>OFFRES</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1.08, marginBottom: '1.5rem' }}>
            Pas juste du montage.<br />
            <em style={{ color: 'var(--accent)' }}>Un système.</em>
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', fontSize: '1.1rem', lineHeight: 1.7 }}>
            Chaque offre combine montage vidéo et couche opérationnelle — calendrier, suivi, automatisation. Vous enregistrez. Le reste tourne sans vous.
          </p>
        </FadeIn>
      </section>

      {/* Pricing */}
      <section style={{ padding: '2rem 2rem 8rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1rem',
        }}>
          {tiers.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1}>
              <div style={{
                border: t.accent ? '1px solid var(--accent)' : '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                padding: '2rem',
                background: t.accent ? 'var(--surface)' : 'var(--bg-2)',
                position: 'relative', height: '100%',
                display: 'flex', flexDirection: 'column',
              }}>
                {t.accent && (
                  <div style={{
                    position: 'absolute', top: '-12px', left: '1.5rem',
                    background: 'var(--accent)', color: '#fff',
                    fontSize: '11px', fontWeight: 600, letterSpacing: '0.06em',
                    padding: '4px 12px', borderRadius: '100px',
                  }}>RECOMMANDÉ</div>
                )}
                <div>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '0.5rem' }}>{t.name}</p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '0.5rem' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: t.accent ? 'var(--accent)' : 'var(--text-primary)' }}>
                      {t.price} €
                    </span>
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>/mois</span>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>{t.desc}</p>
                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', marginBottom: '2rem' }}>
                    {t.items.map(item => (
                      <div key={item} style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'flex-start' }}>
                        <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }}>✓</span>
                        <span style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: 'auto' }}>
                  <Link href="/contact" style={{
                    display: 'block', textAlign: 'center',
                    padding: '12px', borderRadius: 'var(--radius-sm)',
                    background: t.accent ? 'var(--accent)' : 'transparent',
                    border: t.accent ? 'none' : '1px solid var(--border-2)',
                    color: t.accent ? '#fff' : 'var(--text-secondary)',
                    fontWeight: 600, fontSize: '14px',
                    transition: 'all var(--transition)',
                  }} className={t.accent ? 'btn-primary' : 'btn-secondary'}>
                    Commencer avec {t.name}
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Objections */}
      <section style={{
        padding: '8rem 2rem',
        borderTop: '1px solid var(--border)',
        maxWidth: '900px', margin: '0 auto',
      }}>
        <FadeIn>
          <p style={{ fontSize: '12px', letterSpacing: '0.12em', color: 'var(--accent)', fontWeight: 600, marginBottom: '1rem' }}>QUESTIONS FRÉQUENTES</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '3rem' }}>
            Ce que vous avez probablement déjà essayé.
          </h2>
        </FadeIn>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {douleurs.map((d, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr',
                gap: '2rem', padding: '2rem',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-2)',
              }}>
                <div>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.06em' }}>LE PROBLÈME</span>
                  <p style={{ marginTop: '8px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.6, fontStyle: 'italic' }}>
                    &quot;{d.q}&quot;
                  </p>
                </div>
                <div>
                  <span style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.06em' }}>AVEC SKYEFRAMES</span>
                  <p style={{ marginTop: '8px', fontSize: '15px', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                    {d.r}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <style>{`
        .btn-primary:hover { background: var(--teal-600) !important; }
        .btn-secondary:hover { background: var(--surface) !important; color: var(--text-primary) !important; }
        @media (max-width: 640px) {
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
