import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MessageCircle, Camera, MapPin, Clock, DollarSign, Calendar } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from './PageHeader'

const servicesWithPrices = [
  { name: 'Manicure', price: 'KSh 300' },
  { name: 'Gel Polish', price: 'KSh 300' },
  { name: 'Gel & Manicure', price: 'KSh 600' },
  { name: 'Plain Pedicure', price: 'KSh 500' },
  { name: 'Pedicure + Gel', price: 'KSh 800' },
  { name: 'Builder Overlay', price: 'KSh 900' },
  { name: 'Builder + Tips', price: 'KSh 1,500' },
  { name: 'Builder Extension', price: 'KSh 1,200' },
  { name: 'Gum Gel', price: 'KSh 1,500' },
  { name: 'Gum Gel + Tips', price: 'KSh 2,000' },
  { name: 'Gum Gel Extension', price: 'KSh 2,000' },
  { name: 'Stickons', price: 'KSh 500' },
  { name: 'Tips With Gel Plain', price: 'KSh 500' },
  { name: 'French Tips', price: 'KSh 800' },
  { name: 'Gel X', price: 'KSh 1,000' },
  { name: 'Lash Extensions', price: 'Quote' },
  { name: 'House Call Service', price: 'Custom' },
]

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', service: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const whatsappNumber = '254743427511'
    const message = `Hello Mwende's Nail Haven! %0A%0A*Booking Request*%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Service:* ${formData.service}%0A*Message:* ${formData.message || 'No additional message'}`
    toast.success('Redirecting to WhatsApp...')
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank')
    setFormData({ name: '', phone: '', service: '', message: '' })
  }

  const inputStyle = {
    width: '100%', padding: '1.1rem 2rem', borderRadius: '1rem',
    backgroundColor: '#fff', border: '1px solid rgba(231,179,192,0.2)',
    fontSize: '1rem', outline: 'none', boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
    fontFamily: 'Poppins, sans-serif', color: '#3A2A2A', boxSizing: 'border-box'
  }

  return (
    <div style={{ backgroundColor: '#fff' }}>
      <PageHeader
        title="Book Appointment"
        subtitle="Schedule your visit to our Nairobi salon or request a premium house call."
      />
      <section style={{ padding: '6rem 0', backgroundColor: '#fff', minHeight: '100vh' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>

            {/* Left Info */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className="font-cinzel" style={{ fontSize: '1.8rem', fontWeight: 700, color: '#3A2A2A', marginBottom: '2rem' }}>Get In Touch</h3>
              <p style={{ color: '#7A4A57', fontSize: '1.05rem', marginBottom: '2.5rem', lineHeight: 1.8 }}>
                Ready for a transformation? Fill out the form and it will be sent directly to Mwende via WhatsApp.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
                {[
                  { icon: <MessageCircle size={24} />, bg: '#dcfce7', color: '#16a34a', label: 'WhatsApp', value: '0743427511' },
                  { icon: <Phone size={24} />, bg: '#dbeafe', color: '#2563eb', label: 'Call Us', value: '0743427511' },
                  { icon: <Camera size={24} />, bg: '#fce7f3', color: '#db2777', label: 'Instagram', value: '@mwendesnailhaven' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', borderRadius: '1.5rem', backgroundColor: 'rgba(245,232,234,0.4)', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
                    <div style={{ padding: '1rem', borderRadius: '50%', backgroundColor: item.bg, color: item.color, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                      {item.icon}
                    </div>
                    <div>
                      <span style={{ display: 'block', fontWeight: 700, color: '#3A2A2A' }}>{item.label}</span>
                      <span style={{ color: '#7A4A57' }}>{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ backgroundColor: '#3A2A2A', padding: '2.5rem', borderRadius: '2rem', color: '#fff', position: 'relative', overflow: 'hidden' }}>
                <h4 className="font-cinzel" style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Clock size={24} style={{ color: '#D4AF37' }} />
                  Opening Hours
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', opacity: 0.9, fontSize: '1.05rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.75rem' }}>
                    <span>Mon — Sat</span>
                    <span style={{ fontWeight: 700 }}>8:00 AM — 8:00 PM</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Sunday</span>
                    <span style={{ fontWeight: 700 }}>Appointment Only</span>
                  </div>
                </div>
                <div style={{ marginTop: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem', color: '#D4AF37' }}>
                  <MapPin size={24} />
                  <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Nairobi, Kenya</span>
                </div>
              </div>
            </motion.div>

            {/* Right Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ backgroundColor: '#FDF2F8', padding: '3rem', borderRadius: '3rem', boxShadow: '0 8px 40px rgba(0,0,0,0.08)', border: '1px solid #F5E8EA' }}
            >
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#3A2A2A', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Your Full Name</label>
                  <input type="text" required placeholder="e.g. Mwende Jane" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={inputStyle} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#3A2A2A', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Phone Number</label>
                  <input type="tel" required placeholder="07XX XXX XXX" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} style={inputStyle} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#3A2A2A', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', justifyContent: 'space-between' }}>
                    Select Service
                    <span style={{ fontSize: '0.65rem', color: '#D4AF37', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <DollarSign size={10} /> Prices Included
                    </span>
                  </label>
                  <div style={{ position: 'relative' }}>
                    <select required value={formData.service} onChange={e => setFormData({ ...formData, service: e.target.value })} style={{ ...inputStyle, appearance: 'none' }}>
                      <option value="">Choose a service...</option>
                      {servicesWithPrices.map(s => (
                        <option key={s.name} value={`${s.name} (${s.price})`}>{s.name} — {s.price}</option>
                      ))}
                    </select>
                    <div style={{ position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#D4AF37' }}>
                      <Calendar size={20} />
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#3A2A2A', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Special Requests (Optional)</label>
                  <textarea rows={4} placeholder="Tell Mwende about your design ideas..." value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} style={{ ...inputStyle, resize: 'none' }} />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  style={{ width: '100%', backgroundColor: '#D4AF37', color: '#fff', fontWeight: 700, padding: '1.5rem', borderRadius: '1rem', border: 'none', cursor: 'pointer', boxShadow: '0 8px 30px rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', fontSize: '1.1rem', fontFamily: 'Poppins, sans-serif' }}
                >
                  <MessageCircle size={24} />
                  Send Message to Mwende
                </motion.button>

                <p style={{ textAlign: 'center', color: '#E7B3C0', fontSize: '0.85rem', fontWeight: 500 }}>
                  Clicking will open WhatsApp with your booking details
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}