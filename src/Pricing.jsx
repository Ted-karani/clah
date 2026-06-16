import { motion } from 'framer-motion'
import { PageHeader } from './PageHeader'

const pricingData = [
  {
    category: 'Manicure',
    services: [
      { name: 'Manicure', price: '300' },
      { name: 'Gel Polish', price: '300' },
      { name: 'Gel & Manicure', price: '600' },
    ]
  },
  {
    category: 'Pedicure',
    services: [
      { name: 'Plain Pedicure', price: '500' },
      { name: 'Pedicure + Gel', price: '800' },
    ]
  },
  {
    category: 'Overlays',
    services: [
      { name: 'Builder', price: '900' },
      { name: 'Builder + Tips', price: '1,500' },
      { name: 'Builder Extension', price: '1,200' },
      { name: 'Gum Gel', price: '1,500' },
      { name: 'Gum Gel + Tips', price: '2,000' },
      { name: 'Gum Gel Extension', price: '2,000' },
    ]
  },
  {
    category: 'Stickons & Tips',
    services: [
      { name: 'Stickons', price: '500' },
      { name: 'Tips With Gel Plain', price: '500' },
      { name: 'French Tips', price: '800' },
      { name: 'Gel X', price: '1,000' },
    ]
  },
  {
    category: 'Soak Off',
    services: [
      { name: 'Tips', price: '100' },
      { name: 'Builder', price: '150' },
      { name: 'Gum Gel', price: '200' },
    ]
  },
  {
    category: 'Additional',
    services: [
      { name: 'Art Per Nail', price: '50' },
      { name: 'Chrome Design', price: '100/nail' },
      { name: '3D Flowers & Charms', price: 'Quote' },
    ]
  }
]

export const Pricing = () => {
  return (
    <div style={{ backgroundColor: '#fff' }}>
      <PageHeader
        title="Pricing List"
        subtitle="Transparent pricing for our luxury beauty services."
      />
      <section style={{ padding: '6rem 0', backgroundColor: 'rgba(245,232,234,0.3)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
            {pricingData.map((section, idx) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass"
                style={{ padding: '2rem', borderRadius: '1.5rem' }}
              >
                <h3 className="font-cinzel" style={{ fontSize: '1.4rem', fontWeight: 700, color: '#D4AF37', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(231,179,192,0.2)' }}>
                  {section.category}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {section.services.map((service, sIdx) => (
                    <div key={sIdx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ color: '#3A2A2A', fontWeight: 500 }}>{service.name}</span>
                      <div style={{ flexGrow: 1, borderBottom: '1px dotted rgba(231,179,192,0.3)', height: '1px', marginTop: '4px' }} />
                      <span className="font-cinzel" style={{ fontWeight: 700, color: '#7A4A57', whiteSpace: 'nowrap' }}>
                        {service.price !== 'Quote' ? `KSh ${service.price}` : 'Quote'}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div style={{ marginTop: '4rem', textAlign: 'center' }}>
            <p style={{ color: '#7A4A57', fontStyle: 'italic', marginBottom: '2rem' }}>
              * All prices are subject to change. Custom designs may vary in price.
            </p>
            <motion.a
              href="/booking"
              whileHover={{ scale: 1.05 }}
              style={{ display: 'inline-block', backgroundColor: '#D4AF37', color: '#fff', padding: '1rem 3rem', borderRadius: '9999px', fontWeight: 700, textDecoration: 'none', boxShadow: '0 8px 30px rgba(212,175,55,0.3)' }}
            >
              Inquire About Other Services
            </motion.a>
          </div>
        </div>
      </section>
    </div>
  )
}