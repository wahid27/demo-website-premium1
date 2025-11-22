import React, { useState, useEffect, useRef } from 'react';
import { 
  Moon, Sun, Globe, Menu, X, ArrowRight, CheckCircle, 
  Award, Users, TrendingUp, Shield, MapPin, Phone, Mail,
  ChevronLeft, ChevronRight, Star, Rocket, Briefcase, Newspaper,
  PlayCircle
} from 'lucide-react';

/**
 * DATA & TRANSLATIONS
 */
const contentData = {
  id: {
    nav: { home: "Beranda", services: "Layanan", cases: "Studi Kasus", blog: "Wawasan", contact: "Kontak", career: "Karir" },
    hero: {
      badge: "Solusi Digital Terdepan #1",
      title: "Transformasi Bisnis Anda Menuju Era Digital",
      subtitle: "Kami membantu perusahaan B2B mencapai potensi maksimal melalui strategi digital, teknologi canggih, dan desain premium.",
      cta_primary: "Mulai Konsultasi",
      cta_secondary: "Lihat Portfolio"
    },
    stats: [
      { label: "Proyek Selesai", value: "250+" },
      { label: "Klien Puas", value: "98%" },
      { label: "Penghargaan", value: "15+" },
      { label: "Tahun Pengalaman", value: "10+" }
    ],
    trusted: "Dipercaya oleh pemimpin industri",
    services: {
      title: "Layanan Eksklusif",
      subtitle: "Solusi komprehensif untuk pertumbuhan bisnis yang berkelanjutan.",
      items: [
        { title: "Transformasi Digital", desc: "Modernisasi infrastruktur IT dan workflow bisnis Anda." },
        { title: "Pengembangan Web & App", desc: "Sistem yang skalabel, aman, dan berkinerja tinggi." },
        { title: "Digital Marketing B2B", desc: "Strategi berbasis data untuk menjangkau decision makers." },
        { title: "Konsultasi Keamanan", desc: "Audit keamanan siber dan sertifikasi ISO 27001." }
      ]
    },
    testimonials: {
      title: "Apa Kata Mereka",
      subtitle: "Kisah sukses dari partner bisnis kami."
    },
    contact: {
      title: "Hubungi Kami",
      subtitle: "Siap untuk melangkah ke level selanjutnya?",
      form: { name: "Nama Lengkap", email: "Email Perusahaan", msg: "Pesan/Kebutuhan", btn: "Kirim Pesan" }
    }
  },
  en: {
    nav: { home: "Home", services: "Services", cases: "Case Studies", blog: "Insights", contact: "Contact", career: "Careers" },
    hero: {
      badge: "#1 Leading Digital Solution",
      title: "Transform Your Business for the Digital Era",
      subtitle: "We help B2B companies reach maximum potential through digital strategy, advanced technology, and premium design.",
      cta_primary: "Start Consultation",
      cta_secondary: "View Portfolio"
    },
    stats: [
      { label: "Projects Done", value: "250+" },
      { label: "Happy Clients", value: "98%" },
      { label: "Awards", value: "15+" },
      { label: "Years Experience", value: "10+" }
    ],
    trusted: "Trusted by industry leaders",
    services: {
      title: "Exclusive Services",
      subtitle: "Comprehensive solutions for sustainable business growth.",
      items: [
        { title: "Digital Transformation", desc: "Modernize your IT infrastructure and business workflows." },
        { title: "Web & App Development", desc: "Scalable, secure, and high-performance systems." },
        { title: "B2B Digital Marketing", desc: "Data-driven strategies to reach decision makers." },
        { title: "Security Consulting", desc: "Cybersecurity audits and ISO 27001 certification." }
      ]
    },
    testimonials: {
      title: "Client Stories",
      subtitle: "Success stories from our business partners."
    },
    contact: {
      title: "Contact Us",
      subtitle: "Ready to take the next step?",
      form: { name: "Full Name", email: "Corporate Email", msg: "Message/Requirement", btn: "Send Message" }
    }
  }
};

// Hero Slider Images
const heroImages = [
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80", // Modern Office
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80", // Tech Abstract
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80"  // Team Collaboration
];

const testimonialsList = [
  { name: "Budi Santoso", role: "CEO, TechGlobal", text: "Transformasi yang luar biasa. Tim ini memahami kebutuhan B2B secara mendalam.", img: "https://randomuser.me/api/portraits/men/32.jpg" },
  { name: "Sarah Wijaya", role: "Marketing Director, FinCorp", text: "Profesionalisme tingkat tinggi. Hasil kerja mereka meningkatkan leads kami sebesar 200%.", img: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Michael Chen", role: "Founder, StartUp Asia", text: "Desain premium dan fungsionalitas yang sangat cerdas. Sangat direkomendasikan.", img: "https://randomuser.me/api/portraits/men/85.jpg" }
];

const caseStudies = [
  { id: 1, title: "FinTech Dashboard Overhaul", client: "Bank Mega Asia", category: "UI/UX Design", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", result: "40% Increase in User Retention" },
  { id: 2, title: "Supply Chain AI Automation", client: "Logistik Indonesia", category: "AI Development", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80", result: "2x Faster Delivery Time" },
  { id: 3, title: "E-Commerce Re-platforming", client: "Retail Giant", category: "Web Development", image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?w=800&q=80", result: "300% Sales Growth" }
];

const awards = ["ISO 27001 Certified", "Best B2B Agency 2024", "Google Partner Premier"];

/**
 * COMPONENT: ScrollAnimationWrapper
 */
const ScrollAnimation = ({ children, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    });
    const current = domRef.current;
    if (current) observer.observe(current);
    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * MAIN APP COMPONENT
 */
const App = () => {
  const [darkMode, setDarkMode] = useState(false); // Default Light Mode
  const [lang, setLang] = useState('id');
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  
  // State untuk Hero Slider
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  const t = contentData[lang];

  // Timer untuk Hero Slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Ganti gambar setiap 5 detik
    return () => clearInterval(timer);
  }, []);

  // Mock Preloader
  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  // Navbar Scroll Effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const nextTestimonial = () => setTestimonialIndex((prev) => (prev + 1) % testimonialsList.length);
  const prevTestimonial = () => setTestimonialIndex((prev) => (prev - 1 + testimonialsList.length) % testimonialsList.length);

  const navigateTo = (page) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActivePage(page);
    setMobileMenuOpen(false);
  };

  if (loading) {
    return (
      <div className={`fixed inset-0 z-50 flex items-center justify-center ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <h2 className={`text-xl font-bold tracking-widest animate-pulse ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            NEXUS<span className="text-blue-600">CORP</span>
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className={`${darkMode ? 'dark bg-slate-900 text-white' : 'bg-slate-50 text-slate-800'} min-h-screen font-sans transition-colors duration-300`}>
      
      {/* NAVBAR */}
      <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-2 shadow-lg shadow-blue-600/30">
              <Rocket className="text-white w-5 h-5" />
            </div>
            <span className={`text-xl font-bold tracking-tight ${!scrolled && activePage === 'home' ? 'text-white' : 'dark:text-white text-slate-900'}`}>
              NEXUS<span className="text-blue-500">CORP</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {Object.entries(t.nav).map(([key, label]) => (
              <button 
                key={key} 
                onClick={() => navigateTo(key === 'home' ? 'home' : key)}
                className={`text-sm font-medium transition-colors hover:text-blue-400 ${!scrolled && activePage === 'home' ? 'text-white/90' : 'text-slate-600 dark:text-slate-300'}`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button onClick={() => setLang(lang === 'id' ? 'en' : 'id')} className={`p-2 rounded-full transition ${!scrolled && activePage === 'home' ? 'text-white hover:bg-white/10' : 'hover:bg-gray-100 dark:hover:bg-slate-800'}`}>
              <div className="flex items-center text-xs font-bold">
                <Globe className="w-4 h-4 mr-1" /> {lang.toUpperCase()}
              </div>
            </button>
            <button onClick={toggleTheme} className={`p-2 rounded-full transition ${!scrolled && activePage === 'home' ? 'text-white hover:bg-white/10' : 'hover:bg-gray-100 dark:hover:bg-slate-800'}`}>
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => navigateTo('contact')} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-bold transition shadow-lg hover:shadow-blue-500/50 hover:-translate-y-0.5">
              {t.hero.cta_primary}
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={!scrolled && activePage === 'home' ? 'text-white' : ''}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-900 shadow-xl border-t dark:border-slate-800 p-4 flex flex-col space-y-4 animate-in slide-in-from-top-5">
            {Object.entries(t.nav).map(([key, label]) => (
              <button key={key} onClick={() => navigateTo(key === 'home' ? 'home' : key)} className="text-left py-2 border-b dark:border-slate-800">{label}</button>
            ))}
            <div className="flex justify-between pt-2">
              <button onClick={() => setLang(lang === 'id' ? 'en' : 'id')} className="flex items-center text-sm"><Globe className="w-4 h-4 mr-2"/> {lang.toUpperCase()}</button>
              <button onClick={toggleTheme} className="flex items-center text-sm">{darkMode ? 'Light Mode' : 'Dark Mode'}</button>
            </div>
          </div>
        )}
      </nav>

      <main>
        {activePage === 'home' && (
          <>
            {/* HERO SECTION WITH SLIDER */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
              
              {/* Background Slider */}
              {heroImages.map((img, index) => (
                <div 
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentHeroSlide ? 'opacity-100' : 'opacity-0'}`}
                >
                  <img src={img} alt={`Slide ${index}`} className="w-full h-full object-cover animate-pulse-slow scale-105" style={{ animationDuration: '10s' }} />
                  {/* Overlay Gradient Professional */}
                  <div className="absolute inset-0 bg-slate-900/60 bg-gradient-to-t from-slate-900 via-slate-900/40 to-slate-900/30"></div>
                  {/* Radial Vignette */}
                  <div className="absolute inset-0 bg-radial-gradient from-transparent to-slate-950/70"></div>
                </div>
              ))}

              {/* Content - Forced White Text for Contrast */}
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white mt-10">
                <ScrollAnimation>
                  <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-blue-300 text-sm font-bold mb-8 border border-white/20 shadow-lg">
                    <Award className="w-4 h-4 mr-2 text-yellow-400" /> {t.hero.badge}
                  </div>
                  
                  <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight drop-shadow-lg">
                    {t.hero.title}
                  </h1>
                  
                  <p className="text-lg md:text-xl text-blue-50/90 max-w-3xl mx-auto mb-12 leading-relaxed drop-shadow-md font-light">
                    {t.hero.subtitle}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row justify-center gap-5">
                    <button onClick={() => navigateTo('contact')} className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold transition transform hover:-translate-y-1 shadow-lg hover:shadow-blue-500/50 flex items-center justify-center border border-transparent">
                      {t.hero.cta_primary} <ArrowRight className="ml-2 w-5 h-5" />
                    </button>
                    <button onClick={() => navigateTo('cases')} className="group px-8 py-4 bg-transparent hover:bg-white/10 border border-white/30 hover:border-white text-white rounded-full font-bold transition flex items-center justify-center backdrop-blur-sm">
                      <PlayCircle className="w-5 h-5 mr-2 group-hover:text-blue-300 transition-colors" /> {t.hero.cta_secondary}
                    </button>
                  </div>
                </ScrollAnimation>
                
                {/* Awards Badges */}
                <div className="mt-20 flex flex-wrap justify-center gap-8 opacity-90">
                   {awards.map((award, idx) => (
                     <div key={idx} className="flex items-center text-xs font-bold uppercase tracking-widest text-white/70 border border-white/20 px-4 py-2 rounded-lg bg-black/20 backdrop-blur-sm">
                       <CheckCircle className="w-4 h-4 mr-2 text-blue-400" /> {award}
                     </div>
                   ))}
                </div>
              </div>

              {/* Slider Dots */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
                {heroImages.map((_, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setCurrentHeroSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentHeroSlide ? 'w-8 bg-blue-500' : 'bg-white/50 hover:bg-white'}`}
                  />
                ))}
              </div>
            </section>

            {/* TRUSTED BY */}
            <section className="py-12 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
              <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-8">{t.trusted}</p>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 hover:opacity-100 transition-all duration-500 grayscale hover:grayscale-0">
                  {[1,2,3,4,5].map((i) => (
                    <div key={i} className="group">
                      <svg className="h-8 md:h-10 w-auto text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 fill-current transition-colors duration-300" viewBox="0 0 100 30">
                        <path d="M10,15 L20,5 L30,15 L20,25 Z" fill="currentColor" opacity="0.8"/>
                        <text x="35" y="22" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="18" letterSpacing="1">PARTNER</text>
                      </svg>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SERVICES */}
            <section className="py-24 relative bg-slate-50 dark:bg-slate-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                  <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Our Expertise</span>
                  <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-6 text-slate-900 dark:text-white">{t.services.title}</h2>
                  <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">{t.services.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {t.services.items.map((service, idx) => (
                    <ScrollAnimation key={idx} className={`delay-[${idx * 100}ms]`}>
                      <div className="group h-full p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 dark:border-slate-700 hover:-translate-y-2 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-bl-full transition-transform group-hover:scale-150"></div>
                        <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/50 rounded-xl flex items-center justify-center mb-8 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                           {idx === 0 ? <TrendingUp className="w-7 h-7"/> : idx === 1 ? <Rocket className="w-7 h-7"/> : idx === 2 ? <Users className="w-7 h-7"/> : <Shield className="w-7 h-7"/>}
                        </div>
                        <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{service.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">{service.desc}</p>
                        <div className="w-8 h-1 bg-slate-200 dark:bg-slate-700 group-hover:bg-blue-500 group-hover:w-16 transition-all duration-300"></div>
                      </div>
                    </ScrollAnimation>
                  ))}
                </div>
              </div>
            </section>

            {/* STATS & PARALLAX */}
            <section className="py-24 bg-blue-900 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80')] bg-cover bg-fixed opacity-10 mix-blend-overlay"></div>
              <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-blue-500/30">
                  {t.stats.map((stat, idx) => (
                    <div key={idx} className="p-4">
                      <div className="text-5xl md:text-6xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-blue-200">{stat.value}</div>
                      <div className="text-blue-200 text-sm font-bold uppercase tracking-widest mt-2">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CASE STUDIES SLIDER (Preview) */}
            <section className="py-24 bg-white dark:bg-slate-950">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                  <div>
                    <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Portfolio</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-slate-900 dark:text-white">Selected Works</h2>
                  </div>
                  <button onClick={() => navigateTo('cases')} className="group flex items-center text-slate-900 dark:text-white font-bold hover:text-blue-600 transition">
                    View All Projects <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-full ml-3 group-hover:bg-blue-100 group-hover:text-blue-600 transition"><ArrowRight className="w-5 h-5" /></div>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  {caseStudies.map((study, idx) => (
                    <ScrollAnimation key={study.id}>
                      <div onClick={() => navigateTo('cases')} className="group cursor-pointer">
                        <div className="rounded-2xl overflow-hidden shadow-lg relative h-72 mb-6 bg-slate-200">
                            <img src={study.image} alt={study.title} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-300"></div>
                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                View Case
                            </div>
                        </div>
                        <span className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-2 block">{study.category}</span>
                        <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{study.title}</h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">{study.client}</p>
                      </div>
                    </ScrollAnimation>
                  ))}
                </div>
              </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="py-24 relative overflow-hidden bg-slate-50 dark:bg-slate-900">
              <div className="max-w-4xl mx-auto px-4 text-center">
                <Star className="w-12 h-12 text-yellow-400 fill-current mx-auto mb-6" />
                <h2 className="text-3xl md:text-4xl font-bold mb-16 text-slate-900 dark:text-white">{t.testimonials.title}</h2>

                <div className="relative">
                  <div className="transition-all duration-500 transform">
                    <p className="text-2xl md:text-4xl font-serif italic text-slate-800 dark:text-slate-200 mb-10 leading-relaxed">
                      "{testimonialsList[testimonialIndex].text}"
                    </p>
                    <div className="flex flex-col items-center">
                      <img src={testimonialsList[testimonialIndex].img} alt="User" className="w-16 h-16 rounded-full object-cover mb-4 ring-4 ring-blue-100 dark:ring-blue-900" />
                      <h4 className="font-bold text-lg text-slate-900 dark:text-white">{testimonialsList[testimonialIndex].name}</h4>
                      <p className="text-sm text-blue-600 font-semibold">{testimonialsList[testimonialIndex].role}</p>
                    </div>
                  </div>

                  <button onClick={prevTestimonial} className="absolute top-1/2 -left-4 md:-left-20 transform -translate-y-1/2 p-3 rounded-full bg-white dark:bg-slate-800 shadow-xl hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition">
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button onClick={nextTestimonial} className="absolute top-1/2 -right-4 md:-right-20 transform -translate-y-1/2 p-3 rounded-full bg-white dark:bg-slate-800 shadow-xl hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="py-24 bg-gradient-to-r from-blue-900 to-slate-900 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
              
              <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Siap untuk Transformasi Digital?</h2>
                <p className="text-blue-100 mb-10 text-lg md:text-xl max-w-2xl mx-auto">Jadwalkan sesi strategi gratis 30 menit bersama tim ahli kami untuk membedah potensi bisnis Anda.</p>
                <button onClick={() => navigateTo('contact')} className="bg-white text-blue-900 px-10 py-4 rounded-full font-bold shadow-2xl transition transform hover:scale-105 hover:shadow-white/20">
                  Jadwalkan Sekarang
                </button>
              </div>
            </section>
          </>
        )}

        {/* --- OTHER PAGES (Case Study, Contact, etc) --- */}
        {activePage === 'cases' && (
           <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto min-h-screen animate-in fade-in duration-500">
             <div className="text-center mb-20">
               <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Portfolio</span>
               <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6 text-slate-900 dark:text-white">Studi Kasus Mendalam</h2>
               <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Bagaimana kami menyelesaikan masalah kompleks klien dengan solusi inovatif.</p>
             </div>
             
             <div className="space-y-24">
               {caseStudies.map((study, index) => (
                 <div key={study.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center`}>
                    <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden shadow-2xl relative group">
                      <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/10 transition-colors z-10"></div>
                      <img src={study.image} alt={study.title} className="w-full object-cover hover:scale-105 transition duration-700" />
                    </div>
                    <div className="w-full lg:w-1/2 space-y-8">
                      <div className="flex items-center space-x-3 text-blue-600 font-bold uppercase text-sm tracking-widest">
                        <span className="w-12 h-[2px] bg-blue-600"></span>
                        <span>{study.category}</span>
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">{study.title}</h3>
                      <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-2xl border-l-4 border-blue-500 shadow-sm">
                        <h4 className="font-bold mb-2 text-slate-500 text-sm uppercase tracking-wide">Impact</h4>
                        <p className="text-3xl font-bold text-slate-900 dark:text-white">{study.result}</p>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                        Kami bekerja sama dengan {study.client} untuk mengidentifikasi bottleneck dalam sistem mereka. Melalui pendekatan agile dan teknologi terbaru, kami berhasil merancang ulang arsitektur yang tidak hanya efisien tetapi juga skalabel untuk 5 tahun ke depan.
                      </p>
                      <button className="text-blue-600 font-bold hover:text-blue-700 flex items-center group">
                        Baca Studi Kasus Lengkap <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition"/>
                      </button>
                    </div>
                 </div>
               ))}
             </div>
           </div>
        )}

        {activePage === 'contact' && (
          <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto animate-in fade-in duration-500">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                <div>
                  <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Get in Touch</span>
                  <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6 text-slate-900 dark:text-white">{t.contact.title}</h2>
                  <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed">{t.contact.subtitle}</p>
                  
                  <div className="space-y-10 mb-16">
                    <div className="flex items-start group">
                      <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mr-6 shrink-0 group-hover:bg-blue-600 transition-colors duration-300">
                        <MapPin className="text-blue-600 dark:text-blue-400 w-6 h-6 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xl text-slate-900 dark:text-white mb-2">Headquarters</h4>
                        <p className="text-slate-500 dark:text-slate-400">Sudirman Central Business District (SCBD)<br/>Jakarta Selatan, 12190</p>
                      </div>
                    </div>
                    <div className="flex items-start group">
                      <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mr-6 shrink-0 group-hover:bg-blue-600 transition-colors duration-300">
                        <Mail className="text-blue-600 dark:text-blue-400 w-6 h-6 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xl text-slate-900 dark:text-white mb-2">Email Us</h4>
                        <p className="text-slate-500 dark:text-slate-400">hello@nexuscorp.id<br/>careers@nexuscorp.id</p>
                      </div>
                    </div>
                  </div>

                  {/* Custom Map */}
                  <div className="w-full h-80 rounded-3xl overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition duration-500 relative border border-slate-200 dark:border-slate-800">
                     <iframe 
                       width="100%" 
                       height="100%" 
                       frameBorder="0" 
                       scrolling="no" 
                       marginHeight="0" 
                       marginWidth="0" 
                       src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Jakarta%20SCBD+(Nexus%20Corp)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                     ></iframe>
                  </div>
                </div>

                {/* Smart Form */}
                <div className="bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-700 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-full"></div>
                  <h3 className="text-2xl font-bold mb-8 text-slate-900 dark:text-white relative z-10">Send a Message</h3>
                  <form className="space-y-6 relative z-10" onSubmit={(e) => {
                    e.preventDefault();
                    alert("Pesan terkirim! (Simulasi PHP Mailer)");
                  }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">{t.contact.form.name}</label>
                        <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition outline-none" placeholder="John Doe" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">{t.contact.form.email}</label>
                        <input required type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition outline-none" placeholder="john@company.com" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">{t.contact.form.msg}</label>
                      <textarea required rows="4" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition outline-none" placeholder="Tell us about your project..."></textarea>
                    </div>
                    <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/30 transition transform hover:-translate-y-1">
                      {t.contact.form.btn}
                    </button>
                  </form>
                  <p className="text-xs text-slate-400 mt-6 text-center flex items-center justify-center">
                    <Shield className="w-3 h-3 mr-1" /> 256-bit SSL Secured Connection.
                  </p>
                </div>
             </div>
          </div>
        )}

        {(activePage === 'blog' || activePage === 'career') && (
          <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 animate-in zoom-in-95 duration-500 pt-20">
             <div className="bg-blue-50 dark:bg-blue-900/30 p-8 rounded-full mb-8">
               {activePage === 'blog' ? <Newspaper className="w-16 h-16 text-blue-600" /> : <Briefcase className="w-16 h-16 text-blue-600" />}
             </div>
             <h2 className="text-4xl font-bold mb-4 text-slate-900 dark:text-white">{activePage === 'blog' ? 'Wawasan & Berita' : 'Karir di Nexus'}</h2>
             <p className="text-slate-500 max-w-md mb-10 text-lg">Halaman ini sedang dalam tahap pengembangan konten mendalam. Segera hadir fitur lengkap.</p>
             <button onClick={() => navigateTo('home')} className="px-8 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold hover:opacity-90 transition">Kembali ke Beranda</button>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-300 pt-24 pb-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mr-3">
                  <Rocket className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-white">NEXUS<span className="text-blue-500">CORP</span></span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Partner teknologi strategis untuk bisnis masa depan. Fokus pada hasil nyata, keamanan data, dan inovasi berkelanjutan.
              </p>
              <div className="flex space-x-4">
                {[1,2,3].map(i => <div key={i} className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition cursor-pointer"><Globe className="w-5 h-5"/></div>)}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-8 text-white text-lg">Layanan</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="hover:text-blue-400 cursor-pointer transition flex items-center"><ChevronRight className="w-3 h-3 mr-2"/> Digital Transformation</li>
                <li className="hover:text-blue-400 cursor-pointer transition flex items-center"><ChevronRight className="w-3 h-3 mr-2"/> Custom Software</li>
                <li className="hover:text-blue-400 cursor-pointer transition flex items-center"><ChevronRight className="w-3 h-3 mr-2"/> Cloud Solutions</li>
                <li className="hover:text-blue-400 cursor-pointer transition flex items-center"><ChevronRight className="w-3 h-3 mr-2"/> Cyber Security</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-8 text-white text-lg">Perusahaan</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li onClick={() => navigateTo('cases')} className="hover:text-blue-400 cursor-pointer transition flex items-center"><ChevronRight className="w-3 h-3 mr-2"/> Studi Kasus</li>
                <li onClick={() => navigateTo('career')} className="hover:text-blue-400 cursor-pointer transition flex items-center"><ChevronRight className="w-3 h-3 mr-2"/> Karir (Hiring)</li>
                <li onClick={() => navigateTo('blog')} className="hover:text-blue-400 cursor-pointer transition flex items-center"><ChevronRight className="w-3 h-3 mr-2"/> Blog</li>
                <li className="hover:text-blue-400 cursor-pointer transition flex items-center"><ChevronRight className="w-3 h-3 mr-2"/> Kebijakan Privasi</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-8 text-white text-lg">Newsletter</h4>
              <p className="text-sm text-slate-400 mb-6">Dapatkan insight industri teknologi terbaru setiap minggu langsung ke inbox Anda.</p>
              <div className="flex flex-col space-y-3">
                <input type="email" placeholder="Email Anda" className="bg-slate-800 border border-slate-700 text-sm rounded-lg px-4 py-3 w-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500" />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg transition font-bold shadow-lg shadow-blue-900/20">Berlangganan</button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
            <p>&copy; 2024 Nexus Corp Indonesia. All rights reserved.</p>
            <div className="flex space-x-8 mt-6 md:mt-0">
              <span className="flex items-center"><Shield className="w-3 h-3 mr-1"/> ISO 27001 Certified</span>
              <span className="flex items-center"><Shield className="w-3 h-3 mr-1"/> GDPR Compliant</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;