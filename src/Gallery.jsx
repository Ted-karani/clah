import { motion } from 'framer-motion'
import { PageHeader } from './PageHeader'

const galleryItems = [
  {
    title: 'Artistic Manicure',
    category: 'Nail Art',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/3e3f3df0-39b8-437f-bf8f-a3ac76dbda22/artistic-manicure-fix-0e2c141c-1781560324646.webp'
  },
  {
    title: 'Elegant Gel Nails',
    category: 'Gel Nails',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Builder Extension',
    category: 'Builder Nails',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/3e3f3df0-39b8-437f-bf8f-a3ac76dbda22/builder-extensions-fix-4460f503-1781560324312.webp'
  },
  {
    title: 'Classic French',
    category: 'French Tips',
    image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=2080&auto=format&fit=crop'
  },
  {
    title: 'Modern Gel X',
    category: 'Gel X',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2069&auto=format&fit=crop'
  },
  {
    title: 'Lash Extensions',
    category: 'Lash Extensions',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/3e3f3df0-39b8-437f-bf8f-a3ac76dbda22/lash-extensions-1a6cf571-1781559699593.webp'
  }
]

export const Gallery = () => {
  return (
    <div style={{ backgroundColor: '#fff' }}>
      <PageHeader
        title="Visual Gallery"
        subtitle="Explore our latest transformations and nail art masterpieces."
      />
      <section style={{ padding: '6rem 0', backgroundColor: '#FDF2F8' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ columns: '1', gap: '1.5rem' }}>
            <style>{`
              @media (min-width: 768px) { .gallery-grid { columns: 2 !important; } }
              @media (min-width: 1024px) { .gallery-grid { columns: 3 !important; } }
              .gallery-item { break-inside: avoid; margin-bottom: 1.5rem; }
              .gallery-item img { transition: transform 0.7s; }
              .gallery-item:hover img { transform: scale(1.1); }
              .gallery-overlay { opacity: 0; transition: opacity 0.5s; }
              .gallery-item:hover .gallery-overlay { opacity: 1; }
            `}</style>
            <div className="gallery-grid" style={{ columns: 1, gap: '1.5rem' }}>
              {galleryItems.map((item, index) => (
                <motion.div
                  key={index}
                  className="gallery-item"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  style={{ position: 'relative', borderRadius: '1.5rem', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '100%', height: 'auto', objectFit: 'cover', display: 'block' }}
                  />
                  <div
                    className="gallery-overlay"
                    style={{
                      position: 'absolute', inset: 0,
                      backgroundColor: 'rgba(58,42,42,0.6)',
                      display: 'flex', flexDirection: 'column',
                      alignItems: 'center', justifyContent: 'center',
                      padding: '1.5rem', textAlign: 'center'
                    }}
                  >
                    <span className="font-script" style={{ color: '#D4AF37', fontSize: '1.5rem', marginBottom: '8px' }}>{item.category}</span>
                    <h3 className="font-cinzel" style={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>{item.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '4rem', textAlign: 'center' }}>
            <motion.a
              href="https://instagram.com/mwendesnailhaven"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', border: '2px solid #D4AF37', color: '#D4AF37', padding: '0.75rem 2.5rem', borderRadius: '9999px', fontWeight: 700, textDecoration: 'none' }}
            >
              Follow @mwendesnailhaven on Instagram
            </motion.a>
          </div>
        </div>
      </section>
    </div>
  )
}