import { motion } from 'framer-motion'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

export const PageHeader = ({ title, subtitle }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const paths = location.pathname.split('/').filter(p => p)

  return (
    <div style={{ backgroundColor: 'rgba(245,232,234,0.5)', paddingTop: '8rem', paddingBottom: '3rem', borderBottom: '1px solid rgba(231,179,192,0.1)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button
              onClick={() => navigate(-1)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#7A4A57', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}
            >
              <div style={{ padding: '8px', borderRadius: '50%', backgroundColor: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.1)', border: '1px solid rgba(231,179,192,0.1)' }}>
                <ArrowLeft size={18} />
              </div>
              <span style={{ display: 'none' }}>Back</span>
            </button>

            <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.7rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(231,179,192,0.6)' }}>
              <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Home</Link>
              {paths.map((path, i) => (
                <span key={path} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ChevronRight size={12} />
                  <span style={{ color: i === paths.length - 1 ? '#D4AF37' : 'inherit' }}>
                    {path.replace('-', ' ')}
                  </span>
                </span>
              ))}
            </nav>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-cinzel" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, color: '#3A2A2A', marginBottom: '1rem' }}>
              {title}
            </h1>
            {subtitle && (
              <p style={{ color: '#7A4A57', fontSize: '1.1rem', maxWidth: '40rem', fontWeight: 500, fontStyle: 'italic' }}>
                {subtitle}
              </p>
            )}
            <div style={{ width: '80px', height: '4px', backgroundColor: '#D4AF37', marginTop: '1.5rem', borderRadius: '2px' }} />
          </motion.div>
        </div>
      </div>
    </div>
  )
}