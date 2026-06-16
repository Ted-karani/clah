import { motion } from 'framer-motion'
import { Home, MapPin, CheckCircle } from 'lucide-react'
import { PageHeader } from './PageHeader'

const benefits = [
  {
    title: 'Professional Setup',
    desc: 'We bring all necessary premium equipment and hygiene supplies.'
  },
  {
    title: 'Comfort & Privacy',
    desc: 'Enjoy your pampering session in your most comfortable environment.'
  },
  {
    title: 'Flexible Scheduling',
    desc: 'We work around your schedule to provide the best service.'
  }
]

export const HouseCalls = () => {
  return (
    <div style={{ backgroundColor: '#fff' }}>
      <PageHeader
        title="House Calls"
        subtitle="Experience premium luxury beauty services from the comfort of your own home in Nairobi."
      />
      <section style={{ padding: '6rem 0', backgroundColor: '#fff', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4rem' }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ flex: '1 1 300px' }}
            >
              <span className="font-script" style={{ color: '#D4AF37', fontSize: '1.8rem', display: 'block', marginBottom: '1rem' }}>Convenience</span>
              <h2 className="font-cinzel" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, color: '#3A2A2A', marginBottom: '2rem', lineHeight: 1.2 }}>
                House Calls Available –{' '}
                <span style={{ color: '#E7B3C0' }}>Beauty At Your Doorstep</span>
              </h2>
              <p style={{ color: '#7A4A57', fontSize: '1.05rem', marginBottom: '2.5rem', lineHeight: 1.8 }}>
                We provide convenient home-service appointments in Nairobi for clients who prefer professional nail and beauty treatments from the comfort of their homes.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
                {benefits.map((b, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{ backgroundColor: '#F5E8EA', padding: '12px', borderRadius: '50%', color: '#D4AF37', flexShrink: 0 }}>
                      <CheckCircle size={24} />
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 700, color: '#3A2A2A', marginBottom: '4px' }}>{b.title}</h4>
                      <p style={{ color: '#7A4A57' }}>{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <motion.a
                href="/booking"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', backgroundColor: '#D4AF37', color: '#fff', padding: '1rem 2.5rem', borderRadius: '9999px', fontWeight: 700, boxShadow: '0 8px 30px rgba(212,175,55,0.3)', textDecoration: 'none' }}
              >
                <Home size={20} />
                Book a Nairobi House Call
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 50 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ flex: '1 1 300px', position: 'relative' }}
            >
              <div style={{ borderRadius: '2.5rem', overflow: 'hidden', boxShadow: '0 25px 60px rgba(0,0,0,0.15)', border: '8px solid #F5E8EA' }}>
                <img
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/3e3f3df0-39b8-437f-bf8f-a3ac76dbda22/beauty-kit-housecall-09b9a586-1781560391205.webp"
                  alt="House Call Service"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
              <div style={{ position: 'absolute', top: '-40px', right: '-40px', backgroundColor: '#fff', padding: '2rem', borderRadius: '1.5rem', boxShadow: '0 8px 40px rgba(0,0,0,0.1)', border: '1px solid #F5E8EA' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#D4AF37', marginBottom: '8px' }}>
                  <MapPin size={24} fill="currentColor" />
                  <span className="font-cinzel" style={{ fontWeight: 700, fontSize: '1.1rem' }}>Service Area</span>
                </div>
                <p style={{ color: '#7A4A57', fontWeight: 500 }}>Nairobi Town & Surrounding Areas</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}