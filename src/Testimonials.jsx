import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Faith W.',
    rating: 5,
    text: 'My nails lasted weeks and looked amazing. Highly recommended for anyone looking for quality nail art!',
    service: 'Gel Extensions'
  },
  {
    name: 'Mercy J.',
    rating: 5,
    text: 'Professional service and beautiful designs. The attention to detail is truly exceptional.',
    service: 'Pedicure + Gel'
  },
  {
    name: 'Sarah K.',
    rating: 5,
    text: 'The house-call service is extremely convenient. It felt like a spa day right in my living room!',
    service: 'House Call Service'
  }
]

export const Testimonials = () => {
  return (
    <section style={{ padding: '6rem 0', backgroundColor: '#fff', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '5rem', right: 0, width: '16rem', height: '16rem', backgroundColor: 'rgba(231,179,192,0.1)', borderRadius: '50%', filter: 'blur(48px)', marginRight: '-8rem' }} />
      <div style={{ position: 'absolute', bottom: '5rem', left: 0, width: '16rem', height: '16rem', backgroundColor: 'rgba(212,175,55,0.1)', borderRadius: '50%', filter: 'blur(48px)', marginLeft: '-8rem' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem', position: 'relative', zIndex: 10 }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="font-script" style={{ color: '#D4AF37', fontSize: '1.8rem', display: 'block', marginBottom: '1rem' }}>Kind Words</span>
          <h2 className="font-cinzel" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, color: '#3A2A2A' }}>Client Testimonials</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              style={{ backgroundColor: '#FDF2F8', padding: '2.5rem', borderRadius: '2rem', boxShadow: '0 8px 40px rgba(0,0,0,0.08)', border: '1px solid #F5E8EA', position: 'relative' }}
            >
              <div style={{ position: 'absolute', top: '-20px', left: '40px', backgroundColor: '#D4AF37', padding: '1rem', borderRadius: '1rem', boxShadow: '0 4px 15px rgba(212,175,55,0.4)', color: '#fff' }}>
                <Quote size={24} />
              </div>

              <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem', marginTop: '1rem' }}>
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#D4AF37" style={{ color: '#D4AF37' }} />
                ))}
              </div>

              <p style={{ color: '#3A2A2A', fontSize: '1.05rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: 1.7 }}>
                "{t.text}"
              </p>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="font-cinzel" style={{ fontWeight: 700, color: '#7A4A57', fontSize: '1.1rem' }}>{t.name}</span>
                <span style={{ fontSize: '0.75rem', color: '#E7B3C0', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{t.service}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}