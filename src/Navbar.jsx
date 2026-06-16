import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, ArrowLeft } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Services', href: '/services' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'About', href: '/about' },
    { name: 'House Calls', href: '/house-calls' },
  ]

  return (
    <>
      <nav style={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 50, backgroundColor: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(231,179,192,0.1)', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* Top Row: Logo */}
          <div style={{ display: 'flex', alignItems: 'center', padding: '0.75rem 0', position: 'relative', width: '100%', justifyContent: 'center' }}>
            {location.pathname !== '/' && (
              <button
                onClick={() => navigate(-1)}
                style={{ position: 'absolute', left: 0, padding: '8px', color: '#7A4A57', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                <ArrowLeft size={24} />
              </button>
            )}
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="font-cinzel" style={{ fontWeight: 700, fontSize: '1.2rem', letterSpacing: '-0.03em', color: '#3A2A2A' }}>
                MWENDE'S <span style={{ color: '#D4AF37' }}>HAVEN</span>
              </span>
            </Link>
          </div>

          {/* Bottom Row: Nav Tabs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', overflowX: 'auto', paddingBottom: '0.75rem', paddingTop: '0.25rem', borderTop: '1px solid rgba(231,179,192,0.1)', marginTop: '4px' }}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                style={{
                  whiteSpace: 'nowrap',
                  padding: '6px 16px',
                  borderRadius: '9999px',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                  backgroundColor: location.pathname === link.href ? '#D4AF37' : 'transparent',
                  color: location.pathname === link.href ? '#fff' : '#7A4A57',
                }}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/booking"
              style={{
                whiteSpace: 'nowrap',
                padding: '6px 20px',
                borderRadius: '9999px',
                fontSize: '0.875rem',
                fontWeight: 600,
                textDecoration: 'none',
                backgroundColor: '#3A2A2A',
                color: '#fff',
                marginLeft: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Calendar size={14} />
              Book Appointment
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile FAB */}
      <AnimatePresence>
        {location.pathname !== '/booking' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            style={{ position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 40 }}
          >
            <Link
              to="/booking"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: '56px', height: '56px', backgroundColor: '#D4AF37',
                color: '#fff', borderRadius: '50%', boxShadow: '0 8px 30px rgba(212,175,55,0.4)',
                border: '4px solid #fff', textDecoration: 'none'
              }}
            >
              <Calendar size={28} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}