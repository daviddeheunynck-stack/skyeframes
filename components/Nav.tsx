'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { href: '/',          label: 'Accueil'  },
  { href: '/services',  label: 'Services' },
  { href: '/projets',   label: 'Projets'  },
  { href: '/contact',   label: 'Contact'  },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          padding: '0 2rem',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
          background: scrolled ? 'rgba(10,15,13,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'all 0.4s ease',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: '72px',
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <svg width="36" height="28" viewBox="0 0 62 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1.25" y="1.25" width="59.5" height="45.5" rx="4.75" stroke="#9FE1CB" strokeWidth="2.5"/>
            <rect x="-1.5" y="7" width="6" height="9" rx="2" fill="#9FE1CB"/>
            <rect x="-1.5" y="22" width="6" height="9" rx="2" fill="#9FE1CB"/>
            <rect x="57.5" y="7" width="6" height="9" rx="2" fill="#9FE1CB"/>
            <rect x="57.5" y="22" width="6" height="9" rx="2" fill="#9FE1CB"/>
            <line x1="10" y1="37" x2="52" y2="11" stroke="#1D9E75" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="10" cy="37" r="3.5" fill="#1D9E75"/>
            <polygon points="52,11 44,11 48,18" fill="#1D9E75"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '18px', letterSpacing: '-0.02em' }}>
            <span style={{ color: 'var(--text-primary)' }}>Skye</span>
            <span style={{ color: 'var(--accent)' }}>Frames</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {links.map(l => (
            <Link key={l.href} href={l.href} style={{
              fontSize: '14px', fontWeight: 500, letterSpacing: '0.02em',
              color: pathname === l.href ? 'var(--accent)' : 'var(--text-secondary)',
              position: 'relative', transition: 'color var(--transition)',
              display: l.href === '/contact' ? 'none' : undefined,
            }}
            className="nav-link"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/contact" style={{
            padding: '8px 20px', borderRadius: 'var(--radius-sm)',
            background: 'var(--accent)', color: '#fff',
            fontSize: '14px', fontWeight: 600,
            transition: 'background var(--transition)',
          }}
          className="nav-cta"
          >
            Travailler ensemble
          </Link>
        </nav>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 99,
              background: 'var(--bg)', display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: '2rem',
            }}
          >
            {links.map((l, i) => (
              <motion.div key={l.href}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link href={l.href} style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-link:hover { color: var(--text-primary) !important; }
        .nav-cta:hover { background: var(--teal-600) !important; }
        @media (max-width: 768px) {
          nav { display: none !important; }
        }
      `}</style>
    </>
  )
}
