import { Logo } from './Logo'
import { Camera, MessageCircle, Phone, ArrowUp, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

export const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer style={{ backgroundColor: '#3A2A2A', color: '#fff', paddingTop: '6rem', paddingBottom: '3rem', position: 'relative', overflow: 'hidden' }}>
      {/* Dot grid background */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.1, pointerEvents: 'none', backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '5rem' }}>

          {/* Brand */}
          <div style={{ gridColumn: 'span 2' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <span className="font-cinzel" style={{ fontWeight: 700, fontSize: '1.3rem', color: '#D4AF37' }}>MWENDE'S HAVEN</span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '28rem', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '2rem', fontWeight: 300 }}>
              Redefining beauty standards with elegance and professional care. We bring the luxury salon experience to Nairobi or directly to your doorstep.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {[
                { icon: <Camera size={24} />, href: '#' },
                { icon: <MessageCircle size={24} />, href: 'https://wa.me/254743427511' },
                { icon: <Phone size={24} />, href: 'tel:0743427511' },
              ].map((item, i) => (
                <a key={i} href={item.href} style={{ padding: '12px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '50%', color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background-color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#D4AF37'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-cinzel" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.2)' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', fontWeight: 300, color: 'rgba(255,255,255,0.8)' }}>
              {[
                { name: 'Home', href: '/' },
                { name: 'Services', href: '/services' },
                { name: 'Pricing', href: '/pricing' },
                { name: 'Gallery', href: '/gallery' },
                { name: 'Booking', href: '/booking' },
              ].map(link => (
                <li key={link.name}>
                  <Link to={link.href} style={{ color: 'inherit', textDecoration: 'none' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#D4AF37'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-cinzel" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.2)' }}>Contact Info</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', fontWeight: 300, color: 'rgba(255,255,255,0.8)' }}>
              {[
                { icon: <Phone size={18} />, text: '0743427511' },
                { icon: <Camera size={18} />, text: '@mwendesnailhaven' },
                { icon: <MapPin size={18} />, text: 'Nairobi, Kenya' },
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: '#D4AF37' }}>{item.icon}</span>
                  {item.text}
                </li>
              ))}
              <li style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontWeight: 700, color: '#D4AF37', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.1em' }}>Our Haven</span>
                <span>Beauty At Your Doorstep</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '3rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '2rem' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', fontWeight: 300 }}>
            © 2026 Mwende's Nail Haven. All Rights Reserved. Crafted with Elegance.
          </p>
          <button
            onClick={scrollToTop}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: 'rgba(212,175,55,0.2)', padding: '8px 24px', borderRadius: '9999px', border: 'none', cursor: 'pointer', color: '#fff', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(212,175,55,0.4)'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(212,175,55,0.2)'}
          >
            Back to Top
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}