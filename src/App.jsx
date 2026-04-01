import React, { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { Heart, BookOpen, Globe, User, Phone, MapPin, Menu, X, Instagram, Facebook, Twitter, Mail, ChevronRight, Camera, Monitor, Zap, ShieldCheck, Trash2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// --- REUSABLE COMPONENTS ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Works', path: '/works' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-extrabold flex items-center gap-2 group">
          <div className="w-10 h-10 bg-sun-orange rounded-xl flex items-center justify-center shadow-lg transform transition-transform group-hover:rotate-12">
            <Zap className="text-white w-6 h-6" />
          </div>
          <span className={`${scrolled ? 'text-sun-blue' : 'text-sun-blue'} tracking-tight`}>SUN<span className="text-sun-orange">NGO</span></span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`font-semibold hover:text-sun-orange transition-colors ${location.pathname === link.path ? 'text-sun-orange' : 'text-sun-blue-dark'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/register" className="btn-primary py-2 px-6 text-sm">
            Volunteer
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-sun-blue-dark" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-b shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-10 flex flex-col gap-6 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-xl font-bold text-sun-blue-dark hover:text-sun-orange"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/register" className="btn-primary w-full text-center" onClick={() => setIsOpen(false)}>
                Register as Volunteer
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

const Footer = () => (
  <footer className="bg-sun-blue-dark text-white pt-20 pb-10">
    <div className="section-container grid md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
      <div className="col-span-2">
        <div className="text-3xl font-extrabold mb-6">SUN<span className="text-sun-orange">NGO</span></div>
        <p className="text-slate-400 text-lg max-w-md mb-8 leading-relaxed">
          Student Union for Nation is a platform dedicated to empowering students to lead sustainable change. We focus on education, environment, and social equity.
        </p>
        <div className="flex gap-4">
          <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-sun-orange transition-all"><Instagram size={20} /></a>
          <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-sun-orange transition-all"><Facebook size={20} /></a>
          <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-sun-orange transition-all"><Twitter size={20} /></a>
        </div>
      </div>
      <div>
        <h4 className="text-xl font-bold mb-6">Quick Links</h4>
        <ul className="flex flex-col gap-4 text-slate-400">
          <li><Link to="/about" className="hover:text-sun-orange">Our Story</Link></li>
          <li><Link to="/works" className="hover:text-sun-orange">Our Works</Link></li>
          <li><Link to="/gallery" className="hover:text-sun-orange">Photo Gallery</Link></li>
          <li><Link to="/contact" className="hover:text-sun-orange">Contact Us</Link></li>
          <li><Link to="/admin" className="hover:text-sun-orange">Admin Portal</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-xl font-bold mb-6">Connect</h4>
        <ul className="flex flex-col gap-4 text-slate-400">
          <li className="flex gap-3"><Phone size={18} className="text-sun-orange" /> +91 98765 43210</li>
          <li className="flex gap-3"><Mail size={18} className="text-sun-orange" /> info@sun-ngo.org</li>
          <li className="flex gap-3"><MapPin size={18} className="text-sun-orange" /> New Delhi, India</li>
        </ul>
      </div>
    </div>
    <div className="text-center pt-8 text-slate-500 text-sm">
      &copy; 2026 Student Union for Nation (SUN) NGO. All rights reserved. Built with Integrity.
    </div>
  </footer>
)

// --- PAGE COMPONENTS ---

const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sun-blue/10 to-sun-orange/5 -z-10" />
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-sun-orange/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-sun-blue/20 blur-[100px] rounded-full" />

        <div className="section-container grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 rounded-full bg-sun-orange/10 text-sun-orange-dark font-bold text-sm uppercase mb-6 tracking-wider">
              Student Union for Nation
            </span>
            <h1 className="text-6xl md:text-7xl font-extrabold text-sun-blue-dark leading-tight mb-8">
              Empowering Youth to <span className="text-sun-orange">Lead the Future</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
              We bridge the gap between passion and impact. Join thousands of students across the nation making a real difference in their communities.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/register" className="btn-primary text-lg">Start Volunteering</Link>
              <Link to="/works" className="btn-secondary text-lg flex items-center gap-2">
                Our Impact <ChevronRight size={20} />
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
              <img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800" alt="Students collaborating" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-3xl shadow-xl z-20 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
                  <Globe size={32} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-sun-blue-dark">12K+</div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Volunteers Globally</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="py-20 bg-sun-blue-dark text-white relative overflow-hidden">
        <div className="section-container grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { label: 'Cities Covered', val: '40+', icon: MapPin },
            { label: 'Projects Live', val: '150+', icon: Zap },
            { label: 'Lives Impacted', val: '1.2M', icon: Heart },
            { label: 'Youth Leaders', val: '2500', icon: User },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: i * 0.1 }}
            >
              <item.icon className="mx-auto mb-4 text-sun-orange w-10 h-10" />
              <div className="text-4xl font-extrabold mb-2">{item.val}</div>
              <div className="text-slate-400 font-medium uppercase text-xs tracking-[0.2em]">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Works */}
      <section className="py-32 section-container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-extrabold text-sun-blue-dark mb-4">Transforming Missions into <span className="text-sun-orange">Reality</span></h2>
            <p className="text-xl text-slate-500 max-w-xl">From urban forests to rural classrooms, our impact is felt across borders.</p>
          </div>
          <Link to="/works" className="text-sun-blue font-bold flex items-center gap-2 hover:text-sun-orange transition-colors mb-2">View All Works <ChevronRight size={20} /></Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Green Nation Initiative", cat: "Environment", img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800" },
            { title: "Digital Literacy Drive", cat: "Education", img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800" },
            { title: "Young Hearts Foundation", cat: "Healthcare", img: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800" },
          ].map((work, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="rounded-[2rem] overflow-hidden mb-6 relative aspect-[4/5] shadow-lg transition-all duration-500 group-hover:shadow-2xl translate-y-0 group-hover:-translate-y-2">
                <img src={work.img} alt={work.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-sun-blue-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-8 left-8">
                  <span className="text-sun-orange-light text-xs font-bold uppercase tracking-widest block mb-2">{work.cat}</span>
                  <h3 className="text-white text-2xl font-bold leading-tight">{work.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

const About = () => (
  <div className="pt-32 pb-20">
    <div className="section-container">
      <div className="grid md:grid-cols-2 gap-20 items-center mb-32">
        <div>
          <h2 className="text-5xl font-extrabold text-sun-blue-dark mb-8">Our Journey to <span className="text-sun-orange">Unity</span></h2>
          <p className="text-xl text-slate-600 mb-6 leading-relaxed">
            Founded with the singular vision that students are the greatest catalyst for national growth, SUN NGO has grown from a small group of volunteers to a nationwide movement.
          </p>
          <div className="grid grid-cols-2 gap-8 mt-12">
            <div className="p-6 glass-dark rounded-3xl border-l-4 border-sun-orange">
              <h4 className="font-bold text-sun-blue-dark text-xl mb-2">Our Mission</h4>
              <p className="text-slate-500 font-medium">To create a sustainable ecosystem for student-led social service.</p>
            </div>
            <div className="p-6 glass-dark rounded-3xl border-l-4 border-sun-blue">
              <h4 className="font-bold text-sun-blue-dark text-xl mb-2">Our Vision</h4>
              <p className="text-slate-500 font-medium">A nation where every youth is an active agent of positive change.</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg mt-12" alt="Meeting" />
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg" alt="Workshop" />
        </div>
      </div>

      {/* Leadership Section */}
      <h2 className="text-center text-4xl font-extrabold text-sun-blue-dark mb-16">The Minds Behind the <span className="text-sun-orange">Impact</span></h2>
      <div className="grid md:grid-cols-3 gap-10">
        <div className="group text-center">
          <div className="relative w-72 h-72 mx-auto mb-8">
            <div className="absolute inset-0 bg-sun-orange rounded-full transform rotate-6 transition-transform group-hover:rotate-0" />
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&crop=faces&q=80&w=400" alt="Hemanth Kumar" className="absolute inset-0 w-full h-full object-cover rounded-full border-4 border-white z-10" />
          </div>
          <h3 className="text-2xl font-extrabold text-sun-blue-dark">Jordan</h3>
          <p className="text-sun-orange font-bold uppercase tracking-widest text-sm mb-4">Founder & Executive Director</p>
          <p className="text-slate-500 max-w-xs mx-auto">A visionary leader dedicated to mobilizing youth for national service.</p>
        </div>
        {[
          { name: "Kenya", role: "Chief Operating Officer", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&crop=faces&q=80&w=400" },
          { name: "Anish Gupta", role: "Head of Strategy", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&crop=faces&q=80&w=400" }
        ].map((leader, i) => (
          <div key={i} className="text-center">
            <img src={leader.img} alt={leader.name} className="w-64 h-64 mx-auto mb-8 rounded-full border-4 border-slate-100 object-cover" />
            <h3 className="text-2xl font-bold text-sun-blue-dark">{leader.name}</h3>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-2">{leader.role}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
)

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', city: '', interest: 'Education' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Save to localStorage
    const newVolunteer = { ...formData, id: Date.now(), date: new Date().toLocaleDateString() }
    const existing = JSON.parse(localStorage.getItem('sun_volunteers') || '[]')
    localStorage.setItem('sun_volunteers', JSON.stringify([...existing, newVolunteer]))
    
    setSubmitted(true)
  }

  return (
    <div className="pt-40 pb-32 flex justify-center bg-slate-50 min-h-screen">
      <div className="max-w-xl w-full px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-10 rounded-[2.5rem] shadow-2xl border-white"
        >
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={40} fill="currentColor" />
              </div>
              <h2 className="text-3xl font-extrabold text-sun-blue-dark mb-4">Registration Successful!</h2>
              <p className="text-slate-500 mb-8">Thank you, {formData.name}. Our team will contact you within 48 hours to discuss your volunteer journey.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="btn-primary"
              >
                Register Another Volunteer
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-4xl font-extrabold text-sun-blue-dark mb-2 text-center">Join the <span className="text-sun-orange">Union</span></h2>
              <p className="text-slate-500 text-center mb-10">Fill in the details below to start making an impact.</p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-sun-blue-dark mb-2 uppercase tracking-widest">Full Name</label>
                  <input required placeholder="Your Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none focus:border-sun-orange transition-colors bg-slate-50" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-sun-blue-dark mb-2 uppercase tracking-widest">Email</label>
                    <input required type="email" placeholder="email@example.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none focus:border-sun-orange transition-colors bg-slate-50" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-sun-blue-dark mb-2 uppercase tracking-widest">Phone</label>
                    <input required type="tel" placeholder="+91" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none focus:border-sun-orange transition-colors bg-slate-50" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-sun-blue-dark mb-2 uppercase tracking-widest">City</label>
                  <input required placeholder="Your City" value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none focus:border-sun-orange transition-colors bg-slate-50" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-sun-blue-dark mb-2 uppercase tracking-widest">Area of Interest</label>
                  <select value={formData.interest} onChange={e => setFormData({ ...formData, interest: e.target.value })} className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none focus:border-sun-orange transition-colors bg-slate-50 appearance-none">
                    <option>Education</option>
                    <option>Environment</option>
                    <option>Healthcare</option>
                    <option>Community Growth</option>
                  </select>
                </div>
                <button type="submit" className="w-full btn-primary py-5 text-xl font-bold shadow-xl shadow-orange-500/40">
                  Submit Registration
                </button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}

const OurWorks = () => (
  <div className="pt-32 pb-20">
    <div className="section-container">
      <h2 className="text-5xl font-extrabold text-sun-blue-dark mb-16 text-center">Impactful <span className="text-sun-orange">Campaigns</span></h2>
      <div className="space-y-24">
        {[
          { title: "Project Vidyalaya", desc: "Setting up digital classrooms in rural Himachal Pradesh, benefiting over 5,000 students in just 6 months.", img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200", stats: "5K+ Students", pos: 'left' },
          { title: "OxyZone Drive", desc: "Planted 50,000+ saplings across urban concrete jungles in major cities during 2025.", img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200", stats: "50K Trees", pos: 'right' }
        ].map((work, i) => (
          <div key={i} className={`flex flex-col ${work.pos === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}>
            <div className="flex-1 rounded-[3rem] overflow-hidden shadow-2xl h-[400px]">
              <img src={work.img} alt={work.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 space-y-6">
              <div className="text-sun-orange font-black text-2xl tracking-tighter uppercase">{work.stats}</div>
              <h3 className="text-4xl font-extrabold text-sun-blue-dark">{work.title}</h3>
              <p className="text-xl text-slate-500 leading-relaxed">{work.desc}</p>
              <button className="btn-secondary">Read Full Story</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
)

const Gallery = () => (
  <div className="pt-32 pb-20">
    <div className="section-container">
      <h2 className="text-5xl font-extrabold text-sun-blue-dark mb-16 text-center">Moments of <span className="text-sun-orange">Change</span></h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400",
          "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=400",
          "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=400",
          "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=400",
          "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=400",
          "https://images.unsplash.com/photo-1540910419892-4a39d2c3294c?auto=format&fit=crop&q=80&w=400",
          "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=400",
          "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&q=80&w=400",
        ].map((img, i) => (
          <div key={i} className="aspect-square rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300 shadow-md">
            <img src={img} alt="Gallery" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  </div>
)

const Contact = () => (
  <div className="pt-32 pb-20">
    <div className="section-container grid md:grid-cols-2 gap-20">
      <div>
        <h2 className="text-5xl font-extrabold text-sun-blue-dark mb-8">Get in <span className="text-sun-orange">Touch</span></h2>
        <p className="text-xl text-slate-500 mb-12">Have a question? Suggestion? Or just want to say hello? Our team is always ready to talk.</p>

        <div className="space-y-10">
          <div className="flex gap-6">
            <div className="w-14 h-14 bg-sun-orange/10 text-sun-orange rounded-2xl flex items-center justify-center shrink-0"><MapPin /></div>
            <div>
              <h4 className="text-xl font-bold text-sun-blue-dark mb-1">Corporate HQ</h4>
              <p className="text-slate-500">123 Impact Plaza, Janpath Road, New Delhi, 110001</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-14 h-14 bg-sun-blue/10 text-sun-blue rounded-2xl flex items-center justify-center shrink-0"><Mail /></div>
            <div>
              <h4 className="text-xl font-bold text-sun-blue-dark mb-1">Email Support</h4>
              <p className="text-slate-500">bhavanareddybhimavarapu@gmail.com</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-14 h-14 bg-sun-blue-dark/5 text-sun-blue-dark rounded-2xl flex items-center justify-center shrink-0"><Phone /></div>
            <div>
              <h4 className="text-xl font-bold text-sun-blue-dark mb-1">Call Us</h4>
              <p className="text-slate-500">+91 8885250136</p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass p-10 rounded-[2.5rem] shadow-xl border-white">
        <h3 className="text-2xl font-bold text-sun-blue-dark mb-8">Send a Message</h3>
        <form className="space-y-6">
          <input placeholder="Name" className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none focus:border-sun-orange transition-colors" />
          <input placeholder="Email" className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none focus:border-sun-orange transition-colors" />
          <textarea placeholder="Message" rows="4" className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none focus:border-sun-orange transition-colors resize-none"></textarea>
          <button className="w-full btn-primary py-5 font-bold shadow-xl shadow-orange-500/30">Send Message</button>
        </form>
      </div>
    </div>

    {/* Map Placeholder */}
    <div className="section-container mt-20 h-[450px] bg-slate-200 rounded-[3rem] overflow-hidden shadow-inner relative group">
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="text-slate-400 font-bold uppercase tracking-widest text-lg">Interactive Map Integration</p>
      </div>
      <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" alt="Map" className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700 pointer-events-none" />
    </div>
  </div>
)

const Admin = () => {
  const [volunteers, setVolunteers] = useState([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('sun_volunteers') || '[]')
    // We reverse so newest entries show at the top
    setVolunteers(data.reverse())
  }, [])

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to remove this volunteer?")) {
      const updated = volunteers.filter(v => v.id !== id)
      setVolunteers(updated)
      localStorage.setItem('sun_volunteers', JSON.stringify(updated.slice().reverse()))
    }
  }

  return (
    <div className="pt-32 pb-20 min-h-screen bg-slate-50">
      <div className="section-container max-w-6xl">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-4xl font-extrabold text-sun-blue-dark flex items-center gap-3">
              <ShieldCheck className="text-sun-orange w-10 h-10" /> Admin Portal
            </h2>
            <p className="text-slate-500 mt-2">Manage volunteer registrations</p>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
            <User className="text-sun-blue w-5 h-5" />
            <span className="font-bold text-sun-blue-dark">{volunteers.length} Total Volunteers</span>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase tracking-wider text-xs font-bold">
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Contact Info</th>
                  <th className="px-6 py-4">City</th>
                  <th className="px-6 py-4">Interest Area</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {volunteers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-slate-400 font-medium">
                      No volunteers registered yet.
                    </td>
                  </tr>
                ) : (
                  volunteers.map(vol => (
                    <tr key={vol.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-5 text-sm font-medium text-slate-500">{vol.date}</td>
                      <td className="px-6 py-5 font-bold text-sun-blue-dark">{vol.name}</td>
                      <td className="px-6 py-5">
                        <div className="text-sm text-sun-blue-dark">{vol.email}</div>
                        <div className="text-xs text-slate-400">{vol.phone}</div>
                      </td>
                      <td className="px-6 py-5 text-sm text-slate-600">{vol.city}</td>
                      <td className="px-6 py-5">
                        <span className="inline-block px-3 py-1 bg-sun-orange/10 text-sun-orange-dark rounded-full text-xs font-bold">
                          {vol.interest}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button 
                          onClick={() => handleDelete(vol.id)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors inline-block"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

const App = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen relative">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/works" element={<OurWorks />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
