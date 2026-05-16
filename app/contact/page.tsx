'use client'
import { useState } from 'react'
import FadeIn from '@/components/FadeIn'
import { motion } from 'framer-motion'

const niches = ['IA & Automatisation', 'Créateurs de contenu IA', 'Personal Branding', 'Autre']
const budgets = ['Basique — 1 000 €/mois', 'Recommandé — 1 500 €/mois', 'Premium — 2 500 €/mois', 'À définir ensemble']

export default function Contact() {
  const [form, setForm] = useState({ nom: '', email: '', niche: '', budget: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!form.nom || !form.email || !form.message) return
    setSent(true)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '12px 16px',
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)',
    fontSize: '15px', fontFamily: 'var(--font-body)',
    outline: 'none', transition: 'border-color var(--transition)',
  }

  const labelStyle: React.CSSProperties = {
    fontSize: '13px', color: 'var(--text-muted)',
    fontWeight: 500, marginBottom: '8px', display: 'block',
    letterSpacing: '0.03em',
  }

  return (
    <div style={{ paddingTop: '100px' }}>

      {/* Header */}
      <section style={{ padding: '6rem 2rem 4rem', maxWidth: '1100px', margin: '0 auto' }}>
        <FadeIn>
          <p style={{ fontSize: '12px', letterSpacing: '0.12em', color: 'var(--accent)', fontWeight: 600, marginBottom: '1rem' }}>CONTACT</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1.08, marginBottom: '1.5rem' }}>
            Parlons de<br />
            <em style={{ color: 'var(--accent)' }}>votre machine à contenu.</em>
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', fontSize: '1.1rem', lineHeight: 1.7 }}>
            Répondez en moins de 24h. Une vidéo test offerte pour commencer — vous voyez le rendu avant de vous engager.
          </p>
        </FadeIn>
      </section>

      {/* Form + Info */}
      <section style={{ padding: '2rem 2rem 10rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '4rem' }}>

          {/* Form */}
          <FadeIn>
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  padding: '4rem 2rem', textAlign: 'center',
                  border: '1px solid var(--accent)',
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--surface)',
                }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--accent)' }}>
                  Message envoyé.
                </h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  Je vous réponds sous 24h avec une première analyse de votre situation et les prochaines étapes.
                </p>
              </motion.div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={labelStyle}>Prénom & nom *</label>
                    <input
                      style={inputStyle}
                      className="sf-input"
                      placeholder="Thomas Lefèvre"
                      value={form.nom}
                      onChange={e => update('nom', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Email *</label>
                    <input
                      style={inputStyle}
                      className="sf-input"
                      placeholder="thomas@exemple.com"
                      type="email"
                      value={form.email}
                      onChange={e => update('email', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Votre niche</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {niches.map(n => (
                      <button key={n} onClick={() => update('niche', n)} style={{
                        padding: '8px 16px', borderRadius: '100px',
                        border: `1px solid ${form.niche === n ? 'var(--accent)' : 'var(--border)'}`,
                        background: form.niche === n ? 'rgba(29,158,117,0.15)' : 'var(--surface)',
                        color: form.niche === n ? 'var(--accent)' : 'var(--text-muted)',
                        fontSize: '13px', fontWeight: 500, cursor: 'pointer',
                        transition: 'all var(--transition)',
                        fontFamily: 'var(--font-body)',
                      }}>
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Budget envisagé</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {budgets.map(b => (
                      <button key={b} onClick={() => update('budget', b)} style={{
                        padding: '12px 16px', borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${form.budget === b ? 'var(--accent)' : 'var(--border)'}`,
                        background: form.budget === b ? 'rgba(29,158,117,0.12)' : 'var(--surface)',
                        color: form.budget === b ? 'var(--accent)' : 'var(--text-muted)',
                        fontSize: '14px', cursor: 'pointer', textAlign: 'left',
                        transition: 'all var(--transition)',
                        fontFamily: 'var(--font-body)',
                      }}>
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Décrivez votre situation *</label>
                  <textarea
                    style={{ ...inputStyle, minHeight: '160px', resize: 'vertical', lineHeight: 1.6 }}
                    className="sf-input"
                    placeholder="Quelle est votre niche ? Combien publiez-vous par semaine ? Quel est votre objectif dans 3 mois ?"
                    value={form.message}
                    onChange={e => update('message', e.target.value)}
                  />
                </div>

                <button onClick={handleSubmit} style={{
                  padding: '14px 32px', borderRadius: 'var(--radius-sm)',
                  background: 'var(--accent)', color: '#fff',
                  fontWeight: 600, fontSize: '15px', cursor: 'pointer',
                  border: 'none', fontFamily: 'var(--font-body)',
                  transition: 'all var(--transition)',
                  alignSelf: 'flex-start',
                }} className="btn-primary">
                  Envoyer le message →
                </button>
              </div>
            )}
          </FadeIn>

          {/* Email */}
          <FadeIn delay={0.2}>
            <div style={{
              padding: '1.5rem', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)', background: 'var(--bg-2)',
              alignSelf: 'flex-start',
            }}>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 600, letterSpacing: '0.05em' }}>EMAIL DIRECT</p>
              <a href="mailto:david.deheunynck@gmail.com" style={{ color: 'var(--accent)', fontSize: '15px', fontWeight: 500 }}>
                david.deheunynck@gmail.com
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      <style>{`
        .sf-input:focus { border-color: var(--accent) !important; }
        .sf-input::placeholder { color: var(--text-muted); }
        .btn-primary:hover { background: var(--teal-600) !important; transform: translateY(-1px); }
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 380px"] { grid-template-columns: 1fr !important; }
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
