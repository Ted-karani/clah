import { motion } from 'framer-motion'
import { Sparkles, Heart, Star, Scissors } from 'lucide-react'
import { PageHeader } from './PageHeader'

const services = [
  {
    title: 'Manicure Services',
    icon: <Sparkles size={32} style={{ color: '#D4AF37' }} />,
    items: ['Manicure', 'Gel Polish', 'Gel & Manicure'],
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/3e3f3df0-39b8-437f-bf8f-a3ac76dbda22/artistic-manicure-fix-0e2c141c-1781560324646.webp'
  },
  {
    title: 'Pedicure Services',
    icon: <Star size={32} style={{ color: '#D4AF37' }} />,
    items: ['Plain Pedicure', 'Pedicure + Gel'],
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/3e3f3df0-39b8-437f-bf8f-a3ac76dbda22/luxury-pedicure-8e3d8381-1781560324727.webp'
  },
  {
    title: 'Overlay Services',
    icon: <Sparkles size={32} style={{ color: '#D4AF37' }} />,
    items: ['Builder', 'Builder Extension', 'Gum Gel Extension'],
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/3e3f3df0-39b8-437f-bf8f-a3ac76dbda22/builder-extensions-fix-4460f503-1781560324312.webp'
  },
  {
    title: 'Stickons & Tips',
    icon: <Scissors size={32} style={{ color: '#D4AF37' }} />,
    items: ['Stickons', 'Tips with Gel Plain', 'Gel X'],
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/3e3f3df0-39b8-437f-bf8f-a3ac76dbda22/stickons-tips-d7eea3c9-1781560324282.webp'
  },
  {
    title: 'Nail Art',
    icon: <Heart size={32} style={{ color: '#D4AF37' }} />,
    items: ['Art Per Nail', 'Chrome Design', '3D Flowers & Charms'],
    image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=2080&auto=format&fit=crop'
  },
  {
    title: 'Lash Services',
    icon: <Star size={32} style={{ color: '#D4AF37' }} />,
    items: ['Classic Lashes', 'Volume Lashes', 'Hybrid Sets'],
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/3e3f3df0-39b8-437f-bf8f-a3ac76dbda22/lash-extensions-1a6cf571-1781559699593.webp'
  }
]

export const Services = () => {
  return (
    <div style={{ backgroundColor: '#fff' }}>
      <PageHeader
        title="Our Services"
        subtitle="Meticulously crafted beauty treatments tailored for your unique style."
      />
      <section style={{ padding: '6rem 0', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                style={{ backgroundColor: '#FDF2F8', borderRadius: '1.5rem', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', border: '1px solid rgba(245,232,234,0.5)' }}
              >
                <div style={{ height: '16rem', overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={service.image}
                    alt={service.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s' }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                  />
                </div>
                <div style={{ padding: '2rem', textAlign: 'left' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    {service.icon}
                    <h3 className="font-cinzel" style={{ fontSize: '1.3rem', fontWeight: 700, color: '#3A2A2A' }}>{service.title}</h3>
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {service.items.map(item => (
                      <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#7A4A57', fontWeight: 500 }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#D4AF37', flexShrink: 0 }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}