import { motion } from 'framer-motion'

export const Logo = ({ className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`relative flex flex-col items-center justify-center ${className}`}
    >
      <div className="relative">
        <motion.div
          initial={{ y: 5 }}
          animate={{ y: 0 }}
          transition={{ repeat: Infinity, repeatType: 'reverse', duration: 2 }}
          style={{ position: 'absolute', top: '-24px', left: '50%', transform: 'translateX(-50%)', color: '#D4AF37' }}
        >
          <svg width="30" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M5 16L3 5L8.5 10L12 4L15.5 10L21 5L19 16H5Z" />
          </svg>
        </motion.div>

        <span className="font-cinzel" style={{ fontSize: '3.5rem', fontWeight: 700, color: '#D4AF37' }}>M</span>

        <div style={{ position: 'absolute', left: '-24px', bottom: 0, color: '#E7B3C0' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12c0-3 2-5 5-5s5 2 5 5-2 5-5 5-5-2-5-5z" />
            <path d="M7 7c0-1.5 1-2.5 2.5-2.5S12 5.5 12 7" />
          </svg>
        </div>
        <div style={{ position: 'absolute', right: '-24px', bottom: 0, color: '#E7B3C0', transform: 'rotate(12deg)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 8c-2-1-5-1-7 0-3 1-4 3-4 6s1 5 4 6c2 1 5 1 7 0" />
            <path d="M10 12c0-2 1-3 3-3" />
          </svg>
        </div>
      </div>
      <div className="font-cinzel" style={{ marginTop: '4px', fontSize: '0.7rem', letterSpacing: '0.2em', color: '#7A4A57', fontWeight: 600, textTransform: 'uppercase' }}>
        Haven
      </div>
    </motion.div>
  )
}