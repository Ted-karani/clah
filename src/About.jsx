import { motion } from 'framer-motion'
import { PageHeader } from './PageHeader'

export const About = () => {
  return (
    <div style={{ backgroundColor: '#fff' }}>
      <PageHeader
        title="Our Story"
        subtitle="Bringing elegance and professional beauty care to Nairobi since our inception."
      />
      <section style={{ padding: '6rem 0', backgroundColor: '#FDF2F8' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ position: 'relative' }}
            >
              <div style={{ position: 'relative', zIndex: 10, borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 25px 60px rgba(0,0,0,0.15)', border: '4px solid #fff' }}>
                <img
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/3e3f3df0-39b8-437f-bf8f-a3ac76dbda22/artistic-manicure-fix-0e2c141c-1781560324646.webp"
                  alt="Mwende's Nail Haven Art"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
              <div style={{ position: 'absolute', bottom: '-40px', right: '-40px', zIndex: 0, width: '16rem', height: '16rem', backgroundColor: 'rgba(231,179,192,0.2)', borderRadius: '50%', filter: 'blur(48px)' }} />
              <div style={{ position: 'absolute', top: '-40px', left: '-40px', zIndex: 0, width: '16rem', height: '16rem', backgroundColor: 'rgba(212,175,55,0.1)', borderRadius: '50%', filter: 'blur(48px)' }} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="font-script" style={{ color: '#D4AF37', fontSize: '1.8rem', display: 'block', marginBottom: '1rem' }}>About Us</span>
              <h2 className="font-cinzel" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, color: '#3A2A2A', marginBottom: '2rem', lineHeight: 1.2 }}>
                Welcome to Mwende's Nail Haven
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', color: '#7A4A57', lineHeight: 1.8, fontSize: '1.05rem' }}>
                <p>
                  At Mwende's Nail Haven, we specialize in beautiful nail transformations and lash services that help our clients feel confident and elegant.
                </p>
                <p>
                  Whether you visit us in Nairobi or prefer our convenient house-call service, we deliver exceptional beauty experiences with attention to detail and professional care.
                </p>
                <p style={{ fontWeight: 500, color: '#3A2A2A', fontStyle: 'italic', borderLeft: '4px solid #D4AF37', paddingLeft: '1rem' }}>
                  "Our mission is to bring high-end beauty services directly to you, ensuring you look and feel your absolute best."
                </p>
              </div>

              <div style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
                {[
                  { label: 'Nail Art', sub: 'Specialists' },
                  { label: 'Lash Design', sub: 'Premium Quality' },
                  { label: 'House Calls', sub: 'Beauty At Doorstep' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="font-cinzel" style={{ color: '#D4AF37', fontWeight: 700, fontSize: '1.2rem' }}>{item.label}</span>
                    <span style={{ fontSize: '0.85rem', color: '#E7B3C0', fontWeight: 500 }}>{item.sub}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}