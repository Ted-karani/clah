import { motion } from 'framer-motion'
import { Logo } from './Logo'
import { Link } from 'react-router-dom'

export const Hero = () => {
  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', paddingTop: '5rem' }}>
      {/* Background */}
      <div
        style={{
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundImage: 'url(https://storage.googleapis.com/dala-prod-public-storage/generated-images/3e3f3df0-39b8-437f-bf8f-a3ac76dbda22/hero-bg-0d8c1457-1781559699104.webp)',
          backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
        }}
      >
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(245,232,234,0.4)', backdropFilter: 'blur(2px)' }} />
      </div>

      {/* Floating Particles */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              width: '4px', height: '4px',
              backgroundColor: '#E6C98B',
              borderRadius: '50%',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: '0 0 10px #D4AF37'
            }}
            animate={{
              y: [0, -20, 20],
              opacity: [0.2, 0.8, 0.2]
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * 3
            }}
          />
        ))}
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem', zIndex: 20, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <Logo className="mb-8" style={{ transform: 'scale(1.25)' }} />

          <h2 className="font-script" style={{ fontSize: '1.5rem', color: '#E7B3C0', marginBottom: '8px' }}>
            Mwende's Nail Haven
          </h2>
          <h1 className="font-cinzel" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', fontWeight: 900, color: '#3A2A2A', lineHeight: 1.1, marginBottom: '1.5rem', textTransform: 'uppercase' }}>
            LUXURY <span className="text-gold-gradient">NAILS</span> &amp; <span className="text-gold-gradient">LASHES</span>
          </h1>

          <p style={{ fontSize: '1.1rem', color: '#7A4A57', maxWidth: '38rem', marginBottom: '2.5rem', fontWeight: 500 }}>
            Enhancing beauty through elegant nail artistry, premium lash services, and professional house calls in Nairobi.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/booking"
                style={{
                  display: 'inline-block', backgroundColor: '#3A2A2A', color: '#fff',
                  padding: '1rem 2.5rem', borderRadius: '9999px', fontWeight: 700,
                  fontSize: '1.05rem', textDecoration: 'none', boxShadow: '0 8px 30px rgba(0,0,0,0.2)'
                }}
              >
                Book Appointment
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/pricing"
                style={{
                  display: 'inline-block', backgroundColor: 'rgba(255,255,255,0.5)',
                  backdropFilter: 'blur(12px)', border: '1px solid rgba(212,175,55,0.3)',
                  color: '#3A2A2A', padding: '1rem 2.5rem', borderRadius: '9999px',
                  fontWeight: 700, fontSize: '1.05rem', textDecoration: 'none'
                }}
              >
                View Price List
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Wave Bottom */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', overflow: 'hidden', lineHeight: 0 }}>
        <svg style={{ position: 'relative', display: 'block', width: 'calc(100% + 1.3px)', height: '80px' }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.11,114.41,135.32,124.62,204.14,115.35,272.96,106.08,263.39,67.23,321.39,56.44Z" fill="#FDF2F8" />
        </svg>
      </div>
    </section>
  )
}