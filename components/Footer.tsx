import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '3rem 2rem',
      display: 'flex', flexWrap: 'wrap',
      justifyContent: 'space-between', alignItems: 'center',
      gap: '1rem',
      maxWidth: '1200px', margin: '0 auto',
    }}>
      <div>
        <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '16px' }}>
          <span style={{ color: 'var(--text-primary)' }}>Skye</span>
          <span style={{ color: 'var(--accent)' }}>Frames</span>
        </span>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
          De l&apos;idée à la publication, chaque semaine.
        </p>
      </div>
      <nav style={{ display: 'flex', gap: '1.5rem' }}>
        {[['/', 'Accueil'], ['/services', 'Services'], ['/projets', 'Projets'], ['/contact', 'Contact']].map(([href, label]) => (
          <Link key={href} href={href} style={{ fontSize: '13px', color: 'var(--text-muted)', transition: 'color var(--transition)' }}
            className="footer-link">{label}</Link>
        ))}
      </nav>
      <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
        © {new Date().getFullYear()} SkyeFrames — Tous droits réservés
      </p>
      <style>{`.footer-link:hover { color: var(--accent) !important; }`}</style>
    </footer>
  )
}
