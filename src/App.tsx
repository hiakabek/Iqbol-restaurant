import { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Phone, MessageCircle, Calendar, Star, Trophy, Clock, 
  MapPin, Instagram, Facebook, Youtube, ChevronRight, ChevronLeft, 
  Search, Utensils, Send
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-deep-brown border-white/10 shadow-lg py-3' : 'bg-transparent border-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-serif text-3xl font-black text-gold tracking-tighter">Iqbol</a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-cream/90 hover:text-gold transition-colors font-medium text-xs uppercase tracking-[0.2em] relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a href="#reserve" className="bg-terracotta text-white px-6 py-2.5 rounded-full font-bold hover:bg-opacity-90 transition-all text-sm uppercase tracking-widest shadow-lg">
            Book a Table
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-brown border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col space-y-4 p-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-white font-serif text-xl hover:text-gold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#reserve" 
                className="bg-terracotta text-white text-center py-3 rounded-md font-bold text-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book a Table
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=1920")',
        }}
      >
        <div className="absolute inset-0 bg-black/45"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-gold uppercase tracking-[0.3em] font-bold text-xs mb-4">
            Authentic Uzbek Cuisine · Tashkent
          </p>
          <h1 className="text-cream text-5xl md:text-7xl lg:text-8xl font-serif font-black mb-6 leading-tight">
            Where Every Dish <br /> Tells a Story
          </h1>
          <p className="text-cream/80 text-lg md:text-xl font-sans mb-10 max-w-2xl mx-auto leading-relaxed">
            Handcrafted recipes passed down through generations. Come taste the real flavors of Uzbekistan in a warm, inviting atmosphere.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a href="#reserve" className="w-full sm:w-auto bg-terracotta text-white px-10 py-4 rounded-sm font-bold text-lg shadow-2xl hover:-translate-y-1 transition-all active:scale-95">
              Reserve a Table
            </a>
            <a href="#menu" className="w-full sm:w-auto border-2 border-white text-white px-10 py-4 rounded-sm font-bold text-lg hover:bg-white hover:text-deep-brown transition-all active:scale-95">
              View Our Menu
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const TrustStrip = () => {
  const trustItems = [
    { icon: <Star className="text-gold" />, title: "4.9 on Google", sub: "340+ Reviews" },
    { icon: <Trophy className="text-gold" />, title: "Best Uzbek Restaurant", sub: "Tashkent 2024" },
    { icon: <Utensils className="text-gold" />, title: "Est. 2008", sub: "16 Years of Tradition" },
    { icon: <Clock className="text-gold" />, title: "Open Daily", sub: "11:00 – 23:00" },
  ];

  return (
    <section className="bg-cream border-t border-gold/20 py-8 md:h-28 flex items-center shrink-0">
      <div className="container mx-auto px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 lg:gap-0 divide-x-0 lg:divide-x divide-gold/20">
          {trustItems.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center text-center px-4">
              <span className="text-xl mb-1">{idx === 0 ? '⭐' : idx === 1 ? '🏆' : idx === 2 ? '🍽️' : '📍'}</span>
              <span className="text-deep-brown font-bold text-sm tracking-tight">{item.title}</span>
              <span className="text-deep-brown/60 text-[10px] uppercase font-black tracking-widest">{item.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Story = () => {
  return (
    <section id="about" className="py-24 bg-cream/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image */}
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -inset-4 border-2 border-gold/30 translate-x-8 translate-y-8 pointer-events-none"></div>
            <img 
              src="https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&q=80&w=1000" 
              alt="Our Story" 
              className="relative z-10 w-full h-[600px] object-cover shadow-2xl rounded-sm"
              loading="lazy"
            />
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2">
            <div className="w-20 h-1 bg-gold mb-8"></div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-dark-brown">A Table Full of Tradition</h2>
            <div className="space-y-6 text-lg text-dark-brown/80 leading-relaxed font-sans">
              <p>
                Iqbol was founded in 2008 by the Yusupov family with one simple belief: that food is love made visible. Our recipes haven't changed — they were handed down by grandmothers who measured ingredients by heart, not by spoon.
              </p>
              <p>
                Every dish is prepared fresh each morning using local produce from Chorsu Bazaar. Our bread is baked in a clay tandoor, our plov slow-cooked for hours. We don't rush flavour.
              </p>
              <p>
                Whether you're celebrating a birthday, hosting a business lunch, or simply hungry for something real — Iqbol is your table.
              </p>
            </div>
            
            <div className="mt-12 flex items-center space-x-6">
              <img 
                src="https://images.unsplash.com/photo-1577219491135-ce391730fbaf?auto=format&fit=crop&q=80&w=200" 
                alt="Chef" 
                className="w-16 h-16 rounded-full object-cover border-2 border-gold"
                loading="lazy"
              />
              <div>
                <h4 className="font-bold text-dark-brown">Chef Ravshan Yusupov</h4>
                <p className="text-sm text-gold">Head Chef since 2008</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SignatureDishes = () => {
  const dishes = [
    {
      id: 1,
      name: "Osh (Plov)",
      tagline: "The national dish of Uzbekistan.",
      desc: "Slow-cooked rice with lamb, carrots, and spices.",
      price: "45,000 UZS",
      img: "https://images.unsplash.com/photo-1544070282-391517f5350d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      name: "Shashlik",
      tagline: "Flame-grilled perfection.",
      desc: "Tender marinated lamb skewers grilled over charcoal.",
      price: "55,000 UZS",
      img: "https://images.unsplash.com/photo-1529193591184-75458339230e?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      name: "Lagman",
      tagline: "Hearty and warming.",
      desc: "Hand-pulled noodles in a rich meat and vegetable broth.",
      price: "38,000 UZS",
      img: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 4,
      name: "Samsa",
      tagline: "Flaky Tandoor delight.",
      desc: "Pastry filled with seasoned lamb, baked in tandoor.",
      price: "12,000 UZS",
      img: "https://images.unsplash.com/photo-1610484826967-09c5720778c7?auto=format&fit=crop&q=80&w=800"
    },
  ];

  return (
    <section id="menu" className="py-24 bg-white px-2">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 relative inline-block">
            Our Most Loved Dishes
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-1.5 bg-gold rounded-full"></span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {dishes.map((dish) => (
            <motion.div 
              key={dish.id}
              whileHover={{ y: -5 }}
              className="group flex flex-col sm:flex-row bg-cream/20 rounded-xl overflow-hidden border border-transparent hover:border-gold/30 transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              <div className="sm:w-2/5 h-64 sm:h-auto overflow-hidden">
                <img 
                  src={dish.img} 
                  alt={dish.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="sm:w-3/5 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-bold text-dark-brown">{dish.name}</h3>
                    <span className="text-terracotta font-bold">{dish.price}</span>
                  </div>
                  <p className="text-gold font-bold text-xs uppercase tracking-widest mb-3">{dish.tagline}</p>
                  <p className="text-dark-brown/70 leading-relaxed">{dish.desc}</p>
                </div>
                <button className="mt-6 w-full py-3 border border-terracotta text-terracotta font-bold rounded hover:bg-terracotta hover:text-white transition-all">
                  Order / Book to Try
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a href="#" className="inline-flex items-center text-gold font-bold text-lg hover:underline gap-2">
            See Full Menu <ChevronRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { id: 1, src: "https://images.unsplash.com/photo-1541544741938-0af808871cc0", group: "Interior", height: "h-[300px]" },
    { id: 2, src: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8", group: "Food", height: "h-[450px]" },
    { id: 3, src: "https://images.unsplash.com/photo-1529193591184-75458339230e", group: "Food", height: "h-[350px]" },
    { id: 4, src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5", group: "Interior", height: "h-[400px]" },
    { id: 5, src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641", group: "Food", height: "h-[420px]" },
    { id: 6, src: "https://images.unsplash.com/photo-1574096079513-d8259312b785", group: "Events", height: "h-[320px]" },
    { id: 7, src: "https://images.unsplash.com/photo-1502301103665-0b95cc738daf", group: "Food", height: "h-[380px]" },
    { id: 8, src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4", group: "Events", height: "h-[410px]" },
  ];

  const filteredImages = filter === 'All' ? images : images.filter(img => img.group === filter);

  return (
    <section id="gallery" className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-8">Inside Iqbol</h2>
          
          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {['All', 'Food', 'Interior', 'Events'].map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-2 rounded-full font-bold transition-all text-sm tracking-widest uppercase border ${filter === cat ? 'bg-gold border-gold text-white shadow-md' : 'border-gold/30 text-gold hover:bg-gold/10'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredImages.map((img) => (
            <motion.div 
              layout
              key={img.id}
              onClick={() => setSelectedImage(img.src)}
              className={`relative overflow-hidden group cursor-pointer rounded-lg shadow-md ${img.height}`}
            >
              <img 
                src={`${img.src}?auto=format&fit=crop&q=80&w=800`} 
                alt="Gallery" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gold/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="scale-0 group-hover:scale-100 transition-transform duration-300">
                  <Search className="text-white" size={40} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a href="#" className="inline-flex items-center text-gold font-bold transition-all hover:scale-105 gap-2">
            <Instagram size={24} /> Follow us on Instagram @iqbol_restaurant →
          </a>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 md:p-12"
          >
            <button 
              className="absolute top-8 right-8 text-white p-2 hover:bg-white/10 rounded-full transition-all"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </button>
            <img 
              src={`${selectedImage}?auto=format&fit=contain&q=90&w=1600`} 
              className="max-w-full max-h-full object-contain shadow-2xl"
              alt="Gallery Preview"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '19:00',
    guests: '2',
    requests: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Full name is required / Toʻliq ism talab qilinadi';
    if (!formData.phone) newErrors.phone = 'Phone number is required / Telefon raqami talab qilinadi';
    if (!formData.date) newErrors.date = 'Date is required / Sana tanlash talab qilinadi';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="reserve" className="py-24 bg-white px-2">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-stretch rounded-3xl overflow-hidden shadow-2xl bg-cream/10 border border-gold/10">
          {/* Form Side */}
          <div className="w-full lg:w-3/5 p-8 md:p-16">
            <h2 className="text-4xl font-bold mb-4 text-dark-brown">Reserve Your Table</h2>
            <p className="text-dark-brown/60 mb-12 text-lg">We recommend booking ahead, especially on weekends to ensure the best experience.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-dark-brown mb-2 uppercase tracking-widest">Full Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="Ismingizni kiriting"
                    className={`w-full px-4 py-4 rounded-lg bg-white border ${errors.name ? 'border-red-500' : 'border-gold/20'} outline-none focus:border-terracotta transition-all`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1 italic">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-dark-brown mb-2 uppercase tracking-widest">Phone Number</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    placeholder="+998 __ ___ __ __"
                    className={`w-full px-4 py-4 rounded-lg bg-white border ${errors.phone ? 'border-red-500' : 'border-gold/20'} outline-none focus:border-terracotta transition-all`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1 italic">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-bold text-dark-brown mb-2 uppercase tracking-widest">Date</label>
                  <input 
                    type="date" 
                    min={today}
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className={`w-full px-4 py-4 rounded-lg bg-white border ${errors.date ? 'border-red-500' : 'border-gold/20'} outline-none focus:border-terracotta transition-all`}
                  />
                  {errors.date && <p className="text-red-500 text-xs mt-1 italic">{errors.date}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-dark-brown mb-2 uppercase tracking-widest">Time</label>
                  <select 
                    value={formData.time}
                    onChange={e => setFormData({...formData, time: e.target.value})}
                    className="w-full px-4 py-4 rounded-lg bg-white border border-gold/20 outline-none focus:border-terracotta transition-all"
                  >
                    {[11,12,13,14,15,16,17,18,19,20,21,22].map(h => (
                      <option key={h} value={`${h}:00`}>{h}:00</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-dark-brown mb-2 uppercase tracking-widest">Guests</label>
                  <select 
                    value={formData.guests}
                    onChange={e => setFormData({...formData, guests: e.target.value})}
                    className="w-full px-4 py-4 rounded-lg bg-white border border-gold/20 outline-none focus:border-terracotta transition-all"
                  >
                    {[1,2,3,4,5,6,7,8,9,10].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                    <option value="10+">10+ Guests (Event)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-dark-brown mb-2 uppercase tracking-widest">Special Requests (Optional)</label>
                <textarea 
                  rows={4}
                  value={formData.requests}
                  onChange={e => setFormData({...formData, requests: e.target.value})}
                  placeholder="Iltimoslaringizni yozing..."
                  className="w-full px-4 py-4 rounded-lg bg-white border border-gold/20 outline-none focus:border-terracotta transition-all resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full py-5 bg-terracotta text-white font-bold text-xl rounded-lg shadow-xl hover:shadow-terracotta/20 hover:-translate-y-1 transition-all active:scale-95"
              >
                Confirm Reservation
              </button>

              <div className="mt-8 text-center border-t border-gold/10 pt-8">
                <p className="text-dark-brown/60 mb-2">Prefer WhatsApp? Message us directly</p>
                <a href="https://wa.me/9981234567" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center text-terracotta font-bold text-lg hover:underline gap-2">
                  <MessageCircle size={24} /> Message us on WhatsApp →
                </a>
              </div>
            </form>
          </div>

          {/* Image Side */}
          <div className="hidden lg:block lg:w-2/5 relative">
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000" 
              alt="Restaurant Atmosphere" 
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-dark-brown/20 mix-blend-multiply"></div>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {isSubmitted && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-10 right-10 z-[70] bg-green-600 text-white px-8 py-5 rounded-2xl shadow-2xl flex items-center space-x-4 border-2 border-white/20"
          >
            <div className="bg-white/20 p-2 rounded-full">
              <Star size={24} fill="currentColor" />
            </div>
            <div>
              <p className="font-bold text-lg">✅ Thank you!</p>
              <p className="text-sm opacity-90">We'll confirm via WhatsApp shortly.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-cream/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Info */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl font-bold mb-12">Find Us</h2>
            <div className="space-y-10">
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-terracotta/10 text-terracotta rounded-xl">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">Address</h4>
                  <p className="text-lg text-dark-brown/70 leading-relaxed">
                    Amir Temur Avenue 15,<br /> Tashkent, Uzbekistan
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="p-4 bg-terracotta/10 text-terracotta rounded-xl">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">Call Us</h4>
                  <p className="text-lg text-dark-brown/70 leading-relaxed">
                    +998 71 123 45 67
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="p-4 bg-terracotta/10 text-terracotta rounded-xl">
                  <MessageCircle size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">WhatsApp</h4>
                  <a href="https://wa.me/998901234567" className="text-lg text-terracotta font-bold hover:underline">
                    +998 90 123 45 67
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="p-4 bg-terracotta/10 text-terracotta rounded-xl">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">Hours</h4>
                  <p className="text-lg text-dark-brown/70 leading-relaxed">
                    Mon – Sun: 11:00 – 23:00
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="w-full lg:w-1/2 flex flex-col">
            <div className="flex-grow rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-6 min-h-[400px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11986.082725065057!2d69.27890784999999!3d41.3110815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b2d8799478f%3A0x6bba96b528646b5a!2sAmir%20Temur%20Square!5e0!3m2!1sen!2suz!4v1715148000000!5m2!1sen!2suz" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Iqbol Location"
              ></iframe>
            </div>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-4 bg-terracotta text-white font-bold text-center rounded-xl shadow-lg flex items-center justify-center gap-3 hover:-translate-y-1 transition-all"
            >
              <Send size={20} /> Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-dark-brown pt-20 pb-8 text-cream">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-bold text-gold tracking-tight">Iqbol</h2>
            <p className="text-cream/70 leading-relaxed text-lg italic">
              "The taste of home in every bite. Authenticity you can feel."
            </p>
            <div className="flex items-center space-x-6 pt-4">
              <a href="#" className="text-gold hover:text-white transition-colors"><Instagram size={28} /></a>
              <a href="#" className="text-gold hover:text-white transition-colors"><Facebook size={28} /></a>
              <a href="#" className="text-gold hover:text-white transition-colors"><Youtube size={28} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-xl mb-8 border-b border-white/10 pb-4 inline-block">Quick Links</h4>
            <ul className="space-y-5 text-cream/70">
              <li><a href="#" className="hover:text-gold transition-colors block">Home</a></li>
              <li><a href="#menu" className="hover:text-gold transition-colors block">Menu</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors block">About</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors block">Gallery</a></li>
              <li><a href="#reserve" className="hover:text-gold transition-colors block">Reservations</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-xl mb-8 border-b border-white/10 pb-4 inline-block">Contact</h4>
            <ul className="space-y-5 text-cream/70">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-gold shrink-0 mt-1" />
                <span>Amir Temur Avenue 15, Tashkent</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={20} className="text-gold shrink-0 mt-1" />
                <span>+998 71 123 45 67</span>
              </li>
              <li className="flex items-start space-x-3">
                <Utensils size={20} className="text-gold shrink-0 mt-1" />
                <span>info@iqbol.uz</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Map Shortcut */}
          <div>
            <h4 className="font-bold text-xl mb-8 border-b border-white/10 pb-4 inline-block">Newsletter</h4>
            <p className="text-cream/70 mb-6 font-sans">Get our secret recipes and event invites.</p>
            <div className="flex">
              <input type="email" placeholder="Email address" className="bg-white/5 border border-white/20 rounded-l-md px-4 py-3 outline-none focus:border-gold w-full" />
              <button className="bg-gold text-dark-brown px-6 py-3 rounded-r-md font-bold hover:bg-gold/90 transition-all uppercase text-sm">Join</button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 text-center">
          <div className="w-1/3 h-px bg-gold/20 mx-auto mb-10"></div>
          <p className="text-cream/40 text-sm tracking-widest uppercase">
            © 2025 Iqbol Restaurant. All rights reserved. Crafted with heart in Uzbekistan.
          </p>
        </div>
      </div>
    </footer>
  );
};

const MobileStickyBar = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full z-40 bg-terracotta flex divide-x divide-white/20 shadow-[-1px_0_10px_rgba(0,0,0,0.2)]">
      <a href="tel:+998711234567" className="flex-1 flex flex-col items-center justify-center py-3 text-white">
        <Phone size={20} className="mb-1" />
        <span className="text-[10px] uppercase font-bold tracking-widest">Call</span>
      </a>
      <a href="https://wa.me/998901234567" className="flex-1 flex flex-col items-center justify-center py-3 text-white bg-gold text-dark-brown">
        <MessageCircle size={20} className="mb-1" />
        <span className="text-[10px] uppercase font-bold tracking-widest">WhatsApp</span>
      </a>
      <a href="#reserve" className="flex-1 flex flex-col items-center justify-center py-3 text-white">
        <Calendar size={20} className="mb-1" />
        <span className="text-[10px] uppercase font-bold tracking-widest">Book</span>
      </a>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen relative pb-[60px] md:pb-0">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Story />
        <SignatureDishes />
        <Gallery />
        <Reservation />
        <Contact />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}
