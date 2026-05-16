'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import FadeIn from '@/components/FadeIn'

const stats = [
  { value: '5×', label: 'plus de publications par semaine' },
  { value: '48h', label: 'délai de livraison moyen' },
  { value: '100%', label: 'zéro charge opérationnelle' },
]

const services = [
  { icon: '▶', title: 'Montage shorts & reels', desc: 'Rythme, transitions, sous-titres animés. Votre contenu prêt à publier.' },
  { icon: '◈', title: 'Pilotage éditorial', desc: 'Calendrier, suivi des versions, automatisation des relances. La machine tourne.' },
  { icon: '◎', title: 'Identité visuelle vidéo', desc: 'Templates personnalisés, kit de marque, cohérence sur toutes les plateformes.' },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', textAlign: 'center',
        padding: '120px 2rem 6rem', position: 'relative', overflow: 'hidden',
      }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(29,158,117,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* Grid lines */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)',
          pointerEvents: 'none',
        }} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '6px 16px', borderRadius: '100px',
            border: '1px solid var(--border-2)',
            background: 'var(--surface)',
            fontSize: '12px', color: 'var(--teal-200)',
            letterSpacing: '0.08em', fontWeight: 500,
            marginBottom: '2rem',
          }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
          Disponible pour de nouvelles missions
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.4, 0, 0.2, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 8vw, 6.5rem)',
            lineHeight: 1.05, fontWeight: 400,
            maxWidth: '900px',
            marginBottom: '1.5rem',
          }}
        >
          Tu crées, je fais les vidéos qui feront{' '}
          <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>exploser tes vues,</em>
          <br />sans contrainte.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'var(--text-secondary)', maxWidth: '560px',
            marginBottom: '3rem', lineHeight: 1.7,
          }}
        >
          De l&apos;idée à la publication, chaque semaine.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <Link href="/contact" style={{
            padding: '14px 32px', borderRadius: 'var(--radius-sm)',
            background: 'var(--accent)', color: '#fff',
            fontWeight: 600, fontSize: '15px',
            transition: 'all var(--transition)',
            display: 'inline-block',
          }} className="btn-primary">
            Démarrer un projet
          </Link>
          <Link href="/projets" style={{
            padding: '14px 32px', borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-2)',
            color: 'var(--text-secondary)',
            fontWeight: 500, fontSize: '15px',
            transition: 'all var(--transition)',
          }} className="btn-secondary">
            Voir les projets
          </Link>
        </motion.div>
      </section>

      {/* Stats */}
      <section style={{
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '3rem 2rem',
      }}>
        <div style={{
          maxWidth: '1000px', margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem', textAlign: 'center',
        }}>
          {stats.map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.1}>
              <div style={{ padding: '1rem' }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: '3.5rem',
                  color: 'var(--accent)', lineHeight: 1,
                }}>{s.value}</div>
                <div style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '8px' }}>{s.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section style={{ padding: '8rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <FadeIn>
          <div style={{ marginBottom: '4rem' }}>
            <p style={{ fontSize: '12px', letterSpacing: '0.12em', color: 'var(--accent)', fontWeight: 600, marginBottom: '1rem' }}>SERVICES</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', maxWidth: '500px', lineHeight: 1.15 }}>
              Tout ce qu&apos;un créateur IA ne devrait pas faire lui-même.
            </h2>
          </div>
        </FadeIn>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5px', background: 'var(--border)',
          border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden',
        }}>
          {services.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.12}>
              <div style={{
                padding: '2.5rem', background: 'var(--bg-2)',
                transition: 'background var(--transition)',
                height: '100%',
              }} className="service-card">
                <div style={{
                  fontSize: '1.5rem', marginBottom: '1.25rem',
                  color: 'var(--accent)',
                }}>{s.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '18px', marginBottom: '0.75rem' }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <Link href="/services" style={{ fontSize: '14px', color: 'var(--accent)', fontWeight: 500 }} className="link-arrow">
              Voir toutes les offres →
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* CTA */}
      <section style={{
        padding: '8rem 2rem',
        borderTop: '1px solid var(--border)',
        textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
          width: '500px', height: '300px',
          background: 'radial-gradient(ellipse, rgba(29,158,117,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <FadeIn>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 4rem)', marginBottom: '1.5rem' }}>
            Prêt à publier<br />
            <em style={{ color: 'var(--accent)' }}>5× par semaine</em> ?
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '440px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            Une vidéo test offerte pour commencer. Aucun engagement.
          </p>
          <Link href="/contact" style={{
            display: 'inline-block',
            padding: '16px 40px', borderRadius: 'var(--radius-sm)',
            background: 'var(--accent)', color: '#fff',
            fontWeight: 600, fontSize: '16px',
            transition: 'all var(--transition)',
          }} className="btn-primary">
            Parler de votre projet
          </Link>
        </FadeIn>
      </section>

      <style>{`
        .btn-primary:hover { background: var(--teal-600) !important; transform: translateY(-1px); }
        .btn-secondary:hover { background: var(--surface); color: var(--text-primary) !important; }
        .service-card:hover { background: var(--surface) !important; }
        .link-arrow:hover { text-decoration: underline; }
      `}</style>
    </div>
  )
}
