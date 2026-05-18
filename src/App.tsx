/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Globe, 
  Share2, 
  Stethoscope, 
  PlusCircle, 
  Clock, 
  Activity,
  ArrowRight,
  ShieldCheck,
  Instagram,
  Facebook,
  Linkedin
} from 'lucide-react';
import { motion, AnimatePresence, useInView, animate } from 'motion/react';
import { ShiningText } from '@/src/components/ui/shining-text';

function Counter({ value, suffix = "" }: { value: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;

  useEffect(() => {
    if (inView && ref.current) {
      animate(0, numericValue, {
        duration: 2.5,
        ease: "easeOut",
        onUpdate: (latest) => {
          if (ref.current) {
            ref.current.textContent = Math.floor(latest).toString();
          }
        },
      });
    }
  }, [inView, numericValue]);

  return (
    <span className="inline-flex items-baseline">
      <span ref={ref}>0</span>
      <span>{suffix || value.replace(/[0-9]/g, '')}</span>
    </span>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showMobileCTA, setShowMobileCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowMobileCTA(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-medical-bg selection:bg-medical-blue/20">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-medical-blue p-1.5 rounded-lg">
              <Stethoscope className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-display font-bold text-medical-blue uppercase tracking-tight">
              Be Healthy Nagpur
            </span>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative pt-32 pb-24 overflow-hidden">
          {/* Animated Background Layer */}
          <div className="absolute inset-0 z-0 animated-gradient-bg opacity-100" />
          <div className="absolute inset-0 z-0 bg-black/20" /> {/* Darken transition */}
          
          <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white lg:text-left text-center"
            >
              <span className="text-xs font-bold text-white/80 uppercase tracking-widest block mb-4">
                Welcome to our clinic's site
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
                Advanced Healthcare in the Heart of <ShiningText text="Nagpur" className="font-bold" />
              </h1>
              <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto lg:mx-0">
                Dedicated to providing specialized medical care and surgical excellence. Our team of experts is committed to your well-being with state-of-the-art facilities in Maharashtra.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <button className="bg-white text-medical-blue px-6 py-2.5 rounded-md font-medium transition-all hover:bg-opacity-90 active:scale-95 flex items-center gap-2">
                  Book a visit <ArrowRight className="w-4 h-4" />
                </button>
                <button className="border-2 border-white text-white px-6 py-2.5 rounded-md font-medium transition-all hover:bg-white hover:text-medical-blue active:scale-95">
                  Read more
                </button>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute -inset-4 bg-white/10 rounded-[2rem] -rotate-3" />
              <img 
                src="https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?auto=format&fit=crop&q=80&w=800" 
                alt="Doctor"
                className="relative rounded-[2rem] shadow-2xl w-full h-[500px] object-cover"
              />
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-white/50 backdrop-blur-sm border-y border-black/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'YEARS EXPERIENCE', value: '10+' },
                { label: 'HAPPY PATIENTS', value: '5k+' },
                { label: 'EMERGENCY CARE', value: '24/7' },
                { label: 'EXPERT DOCTORS', value: '15+' }
              ].map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl font-bold text-medical-blue mb-1">
                    <Counter value={stat.value} />
                  </div>
                  <div className="text-[10px] font-bold text-medical-text-variant uppercase tracking-widest">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-medical-blue-dark mb-4 relative inline-block">
              Our Services
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-1 bg-medical-blue rounded-full" />
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* General Medicine */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              whileHover={{ y: -5 }}
              className="card-medical text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-medical-blue/10 rounded-2xl flex items-center justify-center mb-6">
                <CheckCircle2 className="text-medical-blue w-8 h-8" />
              </div>
              <h3 className="text-xl mb-4">General Medicine</h3>
              <p className="text-medical-text-variant text-sm mb-6 leading-relaxed">
                Comprehensive care and routine checkups for the whole family, ensuring early detection and health management.
              </p>
              <button className="text-xs font-bold text-medical-blue uppercase tracking-widest px-6 py-2 bg-medical-blue/10 rounded-[4px] hover:bg-medical-blue/20 transition-colors">
                Book Visit
              </button>
            </motion.div>

            {/* Emergency Care */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              whileHover={{ y: -5 }}
              className="card-medical bg-medical-blue text-white text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <PlusCircle className="text-white w-8 h-8" />
              </div>
              <h3 className="text-xl mb-4 text-white">Emergency Care</h3>
              <p className="text-white/80 text-sm mb-6 leading-relaxed">
                Immediate medical attention available 24/7 with specialized triage and acute care capabilities.
              </p>
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-2 text-lg font-bold">
                  <Phone className="w-5 h-5" /> +91 (0) 712 555 1234
                </div>
                <button className="bg-white text-medical-blue px-8 py-3 rounded-md font-bold text-sm uppercase tracking-wider hover:bg-opacity-90 transition-all">
                  Call Now
                </button>
              </div>
            </motion.div>

            {/* Diagnostics */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              whileHover={{ y: -5 }}
              className="card-medical text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-medical-blue/10 rounded-2xl flex items-center justify-center mb-6">
                <Activity className="text-medical-blue w-8 h-8" />
              </div>
              <h3 className="text-xl mb-4">Diagnostics</h3>
              <p className="text-medical-text-variant text-sm mb-6 leading-relaxed">
                Advanced laboratory and imaging services providing accurate results for effective clinical decisions.
              </p>
              <button className="text-xs font-bold text-medical-blue uppercase tracking-widest px-6 py-2 bg-medical-blue/10 rounded-[4px] hover:bg-medical-blue/20 transition-colors">
                Explore Tests
              </button>
            </motion.div>
          </div>
        </section>

        {/* About Clinic Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 relative">
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" 
                alt="Medical Team Working"
                className="rounded-3xl shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-8 -left-8 bg-medical-blue p-8 rounded-2xl shadow-xl z-20 max-w-[200px] text-white">
                <div className="text-lg font-bold mb-1">Modern Tech</div>
                <div className="text-xs opacity-80">State-of-the-art MRI and Surgical suites in Nagpur.</div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-4xl text-medical-blue-dark mb-6">Meet our clinic</h2>
              <p className="text-medical-text-variant mb-8 leading-relaxed">
                Be Healthy Nagpur is Maharashtra's premier private medical center. We combine international standards with local compassion, offering a patient-centric environment where clinical excellence meets personal care.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  'ISO 9001 Certified Facilities',
                  'Specialized ICU and Cardiac Units',
                  'Post-operative Rehabilitation Care'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-medical-text-variant font-medium">
                    <CheckCircle2 className="text-medical-blue w-5 h-5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="btn-primary px-10 py-4 shadow-lg shadow-medical-blue/20">About us</button>
            </div>
          </div>
        </section>

        {/* Doctors Section */}
        <section id="doctors" className="py-24 bg-medical-bg">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl text-medical-blue-dark relative inline-block">
                Our Expert Doctors
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1bg-medical-blue rounded-full" />
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: 'Jennifer Lee',
                  role: 'PEDIATRY DOCTOR',
                  desc: 'Expert in child development and pediatric intensive care with over 12 years of experience.',
                  img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400'
                },
                {
                  name: 'Sara Khan',
                  role: 'DENTIST',
                  desc: 'Specializing in aesthetic dentistry and restorative procedures for a perfect smile.',
                  img: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=400'
                },
                {
                  name: 'Rohit Sharma',
                  role: 'SURGEON',
                  desc: 'Chief surgeon with expertise in minimally invasive techniques and advanced trauma care.',
                  img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400'
                }
              ].map((doctor, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: idx * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="h-64 overflow-hidden">
                    <img src={doctor.img} alt={doctor.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                  </div>
                  <div className="p-8 text-center">
                    <h3 className="text-xl mb-1">{doctor.name}</h3>
                    <div className="text-[10px] font-bold text-medical-blue uppercase tracking-widest mb-4">
                      {doctor.role}
                    </div>
                    <p className="text-sm text-medical-text-variant mb-6 leading-relaxed">
                      {doctor.desc}
                    </p>
                    <div className="flex justify-center gap-3">
                      <button className="p-2 bg-medical-blue/5 rounded-full text-medical-blue hover:bg-medical-blue hover:text-white transition-colors">
                        <Globe className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-medical-blue/5 rounded-full text-medical-blue hover:bg-medical-blue hover:text-white transition-colors">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="bg-white rounded-[24px] p-8 md:p-12 shadow-sm border border-black/5 flex flex-col lg:flex-row gap-16"
          >
            <div className="lg:w-1/2">
              <h2 className="text-3xl text-medical-blue-dark mb-4">Contact Us</h2>
              <p className="text-medical-text-variant mb-8">
                Located in the medical hub of Nagpur, we are easily accessible for all residents of Maharashtra.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-medical-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-medical-blue w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-sm mb-1 uppercase tracking-wider">Our Location</div>
                    <div className="text-medical-text-variant text-sm">123 Health Ave, Civil Lines, Nagpur, Maharashtra, 440001</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-medical-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="text-medical-blue w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-sm mb-1 uppercase tracking-wider">Phone Number</div>
                    <div className="text-medical-text-variant text-sm">+91 705 877 0953</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-medical-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="text-medical-blue w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-sm mb-1 uppercase tracking-wider">Email Address</div>
                    <div className="text-medical-text-variant text-sm">sderek.uct@gmail.com</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="rounded-2xl overflow-hidden shadow-inner border border-black/5 bg-medical-bg aspect-square md:aspect-video lg:aspect-square relative flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800"
                  alt="Location Map"
                  className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="animate-bounce">
                    <MapPin className="w-12 h-12 text-medical-blue fill-medical-blue/20" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-medical-bg pt-20 pb-10 border-t border-black/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-6 text-medical-blue">
                <Stethoscope className="w-6 h-6" />
                <span className="text-lg font-display font-bold uppercase tracking-tight">Be Healthy Nagpur</span>
              </div>
              <p className="text-sm text-medical-text-variant mb-6 leading-relaxed">
                Providing world-class medical facilities and personalized health services to the Nagpur community since 2014.
              </p>
              <div className="flex gap-4">
                <button className="text-medical-text-variant hover:text-medical-blue transition-colors"><Instagram className="w-5 h-5" /></button>
                <button className="text-medical-text-variant hover:text-medical-blue transition-colors"><Facebook className="w-5 h-5" /></button>
                <button className="text-medical-text-variant hover:text-medical-blue transition-colors"><Linkedin className="w-5 h-5" /></button>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm text-medical-text-variant">
                <li><a href="#" className="hover:text-medical-blue transition-colors">General Consultation</a></li>
                <li><a href="#" className="hover:text-medical-blue transition-colors">Specialized Care</a></li>
                <li><a href="#" className="hover:text-medical-blue transition-colors">Emergency</a></li>
                <li><a href="#" className="hover:text-medical-blue transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Opening Hours</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm text-medical-text-variant">
                <div className="flex justify-between border-b border-black/5 pb-2">
                  <span>Mon - Fri</span>
                  <span className="font-medium">08:00 - 20:00</span>
                </div>
                <div className="flex justify-between border-b border-black/5 pb-2">
                  <span>Saturday</span>
                  <span className="font-medium">09:00 - 18:00</span>
                </div>
                <div className="col-span-1 sm:col-span-2 flex justify-between pt-2 text-medical-blue font-bold uppercase tracking-widest text-xs">
                  <span>Emergency</span>
                  <span>24 Hours</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center pt-8 border-t border-black/5">
            <p className="text-[10px] text-medical-text-variant font-medium uppercase tracking-widest">
              © 2024 Be Healthy Nagpur. Powered by Smith&Co.
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <AnimatePresence>
        {showMobileCTA && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-6 right-6 z-[40] lg:hidden"
          >
            <button className="w-full bg-medical-blue text-white py-4 rounded-xl font-bold shadow-2xl shadow-medical-blue/40 flex items-center justify-center gap-2 active:scale-95 transition-transform">
              Book a Visit <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
