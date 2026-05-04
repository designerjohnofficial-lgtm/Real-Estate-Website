import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Menu, 
  X, 
  ChevronRight, 
  ShieldCheck, 
  Trees, 
  Building2, 
  Car,
  Wifi,
  Activity
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-gold selection:text-dark-1">
      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-dark-1/90 backdrop-blur-md border-b border-dark-3/50 py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <span className="w-8 h-8 rounded bg-gold flex items-center justify-center text-dark-1 font-bold text-xl">G</span>
            <span className="font-bold text-xl tracking-tight text-white">Golden<span className="text-gold">City</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-gold transition-colors">About</button>
            <button onClick={() => scrollToSection('amenities')} className="text-gray-300 hover:text-gold transition-colors">Amenities</button>
            <button onClick={() => scrollToSection('gallery')} className="text-gray-300 hover:text-gold transition-colors">Gallery</button>
            <button onClick={() => scrollToSection('contact')} className="px-5 py-2.5 rounded-sm bg-gold text-dark-1 font-semibold hover:bg-gold-hover transition-colors">
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-dark-1 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-lg">
              <button onClick={() => scrollToSection('about')} className="text-left text-gray-300 hover:text-gold border-b border-dark-3 pb-4">About</button>
              <button onClick={() => scrollToSection('amenities')} className="text-left text-gray-300 hover:text-gold border-b border-dark-3 pb-4">Amenities</button>
              <button onClick={() => scrollToSection('gallery')} className="text-left text-gray-300 hover:text-gold border-b border-dark-3 pb-4">Gallery</button>
              <button onClick={() => scrollToSection('contact')} className="text-left text-gold font-semibold pt-2">Contact Us</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            className="w-full h-full object-cover"
            alt="Luxury residential area"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-1 via-dark-1/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-dark-1 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-block px-3 py-1 mb-6 rounded-sm bg-dark-3/80 border border-dark-3 text-gold text-xs font-semibold tracking-widest uppercase">
              Premium Plots in Jewar
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Build Your <br />
              <span className="text-gold">Legacy</span> Today.
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-xl">
              Golden City Jewar offers premium residential plots with world-class amenities near the upcoming International Airport. A golden opportunity for your future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('about')}
                className="px-8 py-4 bg-gold text-dark-1 font-semibold rounded-sm hover:bg-gold-hover transition-colors flex items-center justify-center gap-2 group"
              >
                Discover Golden City
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-dark-2/80 backdrop-blur border border-dark-3 text-white font-semibold rounded-sm hover:bg-dark-3 transition-colors"
              >
                Inquire Now
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-dark-1 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1000&q=80" 
                alt="Modern architecture" 
                className="w-full h-auto rounded-sm shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gold -z-10 rounded-sm opacity-20 hidden md:block"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Choose <span className="text-gold">Golden City?</span></h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Residential Plot Jewar is India's leading real estate provider offering a one-stop solution for all your investment needs. We bring you Golden City—a meticulously planned residential project that guarantees high returns and a luxurious lifestyle.
              </p>
              <p className="text-gray-400 mb-10 leading-relaxed">
                Located near the rapid-development zone of Jewar International Airport, our plots are perfectly positioned for future growth, connectivity, and unmatched living standard.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-2 border-gold pl-4">
                  <div className="text-3xl font-bold text-white mb-1">100%</div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider">Clear Title</div>
                </div>
                <div className="border-l-2 border-gold pl-4">
                  <div className="text-3xl font-bold text-white mb-1">24/7</div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider">Security</div>
                </div>
                <div className="border-l-2 border-gold pl-4">
                  <div className="text-3xl font-bold text-white mb-1">High</div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider">ROI Potential</div>
                </div>
                <div className="border-l-2 border-gold pl-4">
                  <div className="text-3xl font-bold text-white mb-1">Prime</div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider">Location</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="py-24 bg-dark-2">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Plots with <span className="text-gold">Great Amenities</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Experience a lifestyle of comfort and convenience with our carefully curated facilities designed for your well-being.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <ShieldCheck size={32} />, title: 'Gated Community', desc: 'Round-the-clock security with CCTV surveillance.' },
              { icon: <Trees size={32} />, title: 'Lush Green Parks', desc: 'Beautifully landscaped gardens and walking trails.' },
              { icon: <Building2 size={32} />, title: 'Clubhouse', desc: 'Modern club facilities for social gatherings.' },
              { icon: <Car size={32} />, title: 'Wide Roads', desc: 'Spacious internal roads for smooth connectivity.' },
              { icon: <Wifi size={32} />, title: 'Smart Infrastructure', desc: 'Underground cabling and modern drainage system.' },
              { icon: <Activity size={32} />, title: 'Sports Facilities', desc: 'Dedicated areas for outdoor and indoor sports.' },
            ].map((amenity, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-dark-3 p-8 border border-dark-3 hover:border-gold/30 transition-all group"
              >
                <div className="w-16 h-16 bg-dark-1 rounded flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform">
                  {amenity.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{amenity.title}</h3>
                <p className="text-gray-400">{amenity.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-dark-1">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Visual <span className="text-gold">Gallery</span></h2>
              <p className="text-gray-400">A glimpse into the luxurious lifestyle awaiting you.</p>
            </div>
            <button className="text-gold font-medium hover:text-gold-hover flex items-center gap-1 group">
              View All Photos <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform"/>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
              className="lg:col-span-2 aspect-video lg:aspect-auto h-[300px] lg:h-[400px] relative overflow-hidden group cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80" alt="Mansion exterior" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-1/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
              className="h-[300px] lg:h-[400px] relative overflow-hidden group cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80" alt="Beautiful garden" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-1/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
              className="h-[300px] relative overflow-hidden group cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1000&q=80" alt="Architectural features" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-1/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
              className="lg:col-span-2 h-[300px] relative overflow-hidden group cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80" alt="Modern home" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-1/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gold relative overflow-hidden">
        <div className="absolute -right-32 -top-32 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-dark-1 mb-2">Invest in Your Future Today</h2>
            <p className="text-dark-2">Don't miss the opportunity to own a piece of Golden City.</p>
          </div>
          <button onClick={() => scrollToSection('contact')} className="px-8 py-4 bg-dark-1 text-white font-semibold rounded-sm hover:bg-dark-2 transition-colors shrink-0">
            Schedule a Site Visit
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-dark-2">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Get In <span className="text-gold">Touch</span></h2>
              <p className="text-gray-400 mb-10">
                Have questions about Golden City? Our team is ready to assist you in finding the perfect plot for your dream home or investment.
              </p>

              <div className="flex flex-col gap-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-dark-3 rounded flex items-center justify-center shrink-0 text-gold">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Our Office</h4>
                    <p className="text-gray-400 leading-relaxed">
                      Sector 12, Near Jewar Airport<br />
                      Greater Noida, UP 203155
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-dark-3 rounded flex items-center justify-center shrink-0 text-gold">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Call Us</h4>
                    <p className="text-gray-400 leading-relaxed">
                      +91 98765 43210<br />
                      Mon-Sat: 10:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-dark-3 rounded flex items-center justify-center shrink-0 text-gold">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Email Us</h4>
                    <p className="text-gray-400 leading-relaxed">
                      info@residentialplotjewar.com<br />
                      sales@residentialplotjewar.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-dark-1 p-8 rounded-sm shadow-xl border border-dark-3">
              <h3 className="text-2xl font-bold text-white mb-6">Send an Inquiry</h3>
              <form className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                    <input type="text" className="w-full bg-dark-2 border border-dark-3 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                    <input type="text" className="w-full bg-dark-2 border border-dark-3 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                  <input type="email" className="w-full bg-dark-2 border border-dark-3 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                  <input type="tel" className="w-full bg-dark-2 border border-dark-3 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors" placeholder="+91 00000 00000" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                  <textarea rows={4} className="w-full bg-dark-2 border border-dark-3 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors resize-none" placeholder="I'm interested in knowing more about..."></textarea>
                </div>
                <button type="button" className="w-full bg-gold text-dark-1 font-bold py-4 rounded-sm mt-2 hover:bg-gold-hover transition-colors">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-1 border-t border-dark-3 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded bg-gold flex items-center justify-center text-dark-1 font-bold">G</span>
              <span className="font-bold text-lg tracking-tight text-white">Golden<span className="text-gold">City</span></span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              India's best real estate company offering a one-stop solution for luxurious residential plots in Jewar.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
            <ul className="flex flex-col gap-2">
              <li><button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-gold transition-colors text-sm">Home</button></li>
              <li><button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-gold transition-colors text-sm">About Us</button></li>
              <li><button onClick={() => scrollToSection('amenities')} className="text-gray-400 hover:text-gold transition-colors text-sm">Amenities</button></li>
              <li><button onClick={() => scrollToSection('gallery')} className="text-gray-400 hover:text-gold transition-colors text-sm">Gallery</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Legal</h4>
            <ul className="flex flex-col gap-2">
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-dark-3 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Golden City Jewar. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
