import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { SeoMeta } from '@/seo/seo-meta'
import {
  Trophy,
  Globe,
  Calendar,
  Sparkles,
  Target,
  ArrowDown,
  MapPin,
  Heart,
  Quote,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  User
} from 'lucide-react'
import { gsap } from '@/config/gsap'
import { useGSAP } from '@gsap/react'

// Image list for the Lightbox / Gallery (Complete 34 assets recursively loaded from all folders)
const galleryImages = [
  // Arbedo (Main Swiss/Ticino highlights)
  { url: '/images/arbedo/a4.JPEG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/arbedo/a1.JPEG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/arbedo/a2.JPEG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/arbedo/a3.JPEG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/arbedo/a5.JPEG', category: 'Suíça', caption: 'gallery.capSuica' },

  // Brasil (Origins and national career)
  { url: '/images/brasil/b2.JPEG', category: 'Brasil', caption: 'gallery.capInfancia' },
  { url: '/images/brasil/b1.JPEG', category: 'Brasil', caption: 'gallery.capBrasil' },
  { url: '/images/brasil/b3.JPEG', category: 'Brasil', caption: 'gallery.capBrasil' },
  { url: '/images/brasil/b4.JPEG', category: 'Brasil', caption: 'gallery.capBrasil' },
  { url: '/images/brasil/b5.JPEG', category: 'Brasil', caption: 'gallery.capBrasil' },
  { url: '/images/brasil/b6.JPEG', category: 'Brasil', caption: 'gallery.capBrasil' },
  { url: '/images/brasil/b7.JPEG', category: 'Brasil', caption: 'gallery.capBrasil' },
  { url: '/images/brasil/b8.JPEG', category: 'Brasil', caption: 'gallery.capBrasil' },
  { url: '/images/brasil/b9.JPEG', category: 'Brasil', caption: 'gallery.capBrasil' },

  // Família
  { url: '/images/ravecchia/familia.JPG', category: 'Família', caption: 'gallery.capFamilia' },

  // Itália
  { url: '/images/italia/it.JPEG', category: 'Itália', caption: 'gallery.capItalia' },

  // Mendrisio (Swiss professional chapters)
  { url: '/images/mendrisio/1.JPEG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/mendrisio/2.JPEG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/mendrisio/3.JPEG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/mendrisio/4.JPEG', category: 'Suíça', caption: 'gallery.capSuica' },

  // Agno
  { url: '/images/agno/11.PNG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/agno/12.JPEG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/agno/13.JPEG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/agno/14.JPEG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/agno/15.JPEG', category: 'Suíça', caption: 'gallery.capSuica' },

  // Moderna
  { url: '/images/moderna/m1.JPG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/moderna/m2.JPG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/moderna/m3.jpeg', category: 'Suíça', caption: 'gallery.capSuica' },

  // Claro
  { url: '/images/claro/c1.JPG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/claro/luca.jpeg', category: 'Suíça', caption: 'gallery.capSuica' },

  // Ravecchia (Swiss late chapter & records)
  { url: '/images/ravecchia/r2.jpg', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/ravecchia/r3.JPG', category: 'Suíça', caption: 'gallery.capSuica' },
  { url: '/images/ravecchia/r4.jpg', category: 'Suíça', caption: 'gallery.capSuica' }
]

// Custom circular flag SVG components for cross-platform rendering consistency (especially Windows)
const BrazilFlag = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <mask id="brazilMask">
      <circle cx="256" cy="256" r="256" fill="#fff" />
    </mask>
    <g mask="url(#brazilMask)">
      <rect width="512" height="512" fill="#439246" />
      <path d="M256 50 L462 256 L256 462 L50 256 Z" fill="#FFC80A" />
      <circle cx="256" cy="256" r="105" fill="#283E82" />
      <path d="M151 256 C180 270 220 275 260 275 C310 275 345 265 361 256 C361 250 361 245 361 240 C351 176 309 151 256 151 C198 151 151 198 151 256 Z" fill="#FFF" />
      <circle cx="256" cy="256" r="105" stroke="#FFF" strokeWidth="6" strokeDasharray="3 9" fill="none" />
    </g>
  </svg>
)

const ItalyFlag = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <mask id="italyMask">
      <circle cx="256" cy="256" r="256" fill="#fff" />
    </mask>
    <g mask="url(#italyMask)">
      <rect x="0" y="0" width="170.6" height="512" fill="#49975E" />
      <rect x="170.6" y="0" width="170.8" height="512" fill="#F0F0F0" />
      <rect x="341.4" y="0" width="170.6" height="512" fill="#D80027" />
    </g>
  </svg>
)

const SwissFlag = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <mask id="swissMask">
      <circle cx="256" cy="256" r="256" fill="#fff" />
    </mask>
    <g mask="url(#swissMask)">
      <rect width="512" height="512" fill="#D80027" />
      <path d="M370 216 H296 V142 C296 130 286 120 274 120 H238 C226 120 216 130 216 142 V216 H142 C130 216 120 226 120 238 V274 C120 286 130 296 142 296 H216 V370 C216 382 226 392 238 392 H274 C286 392 296 382 296 370 V296 H370 C382 296 392 286 392 274 V238 C392 226 382 216 370 216 Z" fill="#FFF" />
    </g>
  </svg>
)



// Helper to duplicate items in the infinite scrolling conveyor belt track
const getMarqueeItems = (items: typeof galleryImages) => {
  if (items.length === 0) return []
  let set = [...items]
  while (set.length < 15) {
    set = [...set, ...items]
  }
  return [...set, ...set]
}

export function KallebePage() {
  const { t, i18n } = useTranslation()
  const [activeTab, setActiveTab] = useState<'brazil' | 'italy' | 'switzerland'>('switzerland')
  const [selectedImageIdx, setSelectedImageIdx] = useState<number | null>(null)
  const [scrolled, setScrolled] = useState(false)
  
  const containerRef = useRef<HTMLDivElement>(null)

  // Handle scroll events to shrink/tint floating elements
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // GSAP Orchestration for Premium Page Transitions and Scroll Reveals
  useGSAP(() => {
    // Hero Entrance
    const tl = gsap.timeline()
    tl.from('.hero-bg-img', { scale: 1.15, filter: 'blur(8px)', opacity: 0, duration: 2, ease: 'power2.out' })
      .from('.hero-title-main', { opacity: 0, y: 35, duration: 1, ease: 'power4.out' }, '-=1.2')
      .from('.hero-subtitle-main', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .from('.hero-signature-anim', { opacity: 0, scale: 0.9, duration: 1, ease: 'power2.out' }, '-=0.4')
      .from('.hero-scroll-btn', { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=0.4')

    // Stats Section ScrollTrigger
    gsap.from('.stat-card-anim', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#stats',
        start: 'top 85%'
      }
    })

    // Narrative Sections ScrollTrigger
    gsap.from('.narrative-fade-left', {
      x: -50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#biografia',
        start: 'top 80%'
      }
    })

    // Faith & Purpose ScrollTrigger
    gsap.from('.faith-card-anim', {
      scale: 0.95,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#faith-section',
        start: 'top 80%'
      }
    })
  }, { scope: containerRef })

  // 3D Tilt Event Handlers for interactive visuals
  const handle3DTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    
    // Calculate rotation (-10 to 10 degrees)
    const rotateX = ((centerY - y) / centerY) * 10
    const rotateY = ((x - centerX) / centerX) * 10
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
    card.style.transition = 'transform 0.1s ease'
  }

  const reset3DTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    card.style.transition = 'transform 0.5s ease'
  }

  const currentLang = i18n.language || 'pt'

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng)
  }

  // Lightbox handlers
  const openLightbox = (index: number) => setSelectedImageIdx(index)
  const closeLightbox = () => setSelectedImageIdx(null)
  const prevImage = () => {
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((selectedImageIdx - 1 + galleryImages.length) % galleryImages.length)
    }
  }
  const nextImage = () => {
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((selectedImageIdx + 1) % galleryImages.length)
    }
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-gallo-black text-gallo-white font-sans selection:bg-gallo-gold/20 relative overflow-x-hidden">
      <SeoMeta title={t('hero.title')} description={t('hero.subtitle')} image="/images/arbedo/a4.JPEG" />
      
      {/* Sleek Floating Header with Logo and Language Selector */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-gallo-black/95 backdrop-blur-md py-3 border-b border-gallo-gold/10 shadow-lg shadow-black/80' : 'bg-transparent py-5'
      }`}>
        <div className="container mx-auto px-4 flex justify-between items-center max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center"
          >
            <span className="text-2xl sm:text-3xl font-signature text-gallo-gold select-none leading-none brand-signature mt-0.5 filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              Kallebe Gallo
            </span>
          </motion.div>

          {/* Luxury Floating Language Switcher */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative flex items-center bg-gallo-black-card/85 border border-gallo-gold/20 p-1 rounded-full backdrop-blur-sm shadow-md"
          >
            <div className="absolute inset-0 bg-gallo-green/10 rounded-full pointer-events-none" />
            {(['pt', 'it', 'en'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => changeLanguage(lang)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 z-10 ${
                  currentLang === lang ? 'text-gallo-black' : 'text-gallo-gold-soft hover:text-gallo-white'
                }`}
              >
                {currentLang === lang && (
                  <motion.div
                    layoutId="activeLang"
                    className="absolute inset-0 bg-gallo-gold rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-20">{lang}</span>
              </button>
            ))}
          </motion.div>
        </div>
      </header>

      {/* Hero Section - Redesigned with a full-bleed background image occupying the entire space, keeping Kallebe and the ball fully visible */}
      <section className="relative min-h-[92vh] lg:min-h-[100vh] flex items-center px-4 overflow-hidden pt-28 pb-16 bg-gallo-black">
        
        {/* Full-width Absolute Background Container */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
          {/* Main Background Image - Occupies the ENTIRE space of the hero section */}
          <img 
            src="/images/hero-kicking.png" 
            alt="Kallebe Gallo Chutando a Bola" 
            className="absolute inset-0 w-full h-full object-cover object-[75%_bottom] md:object-right-bottom opacity-90 md:opacity-100 hero-bg-img z-0"
          />
          
          {/* Premium dark gradient overlays to blend the background layers and ensure text legibility */}
          {/* Left-to-right gradient on desktop: dark on the left for text readability, completely transparent on the right to keep Kallebe fully sharp */}
          <div className="absolute inset-0 bg-gradient-to-r from-gallo-black via-gallo-black/60 to-transparent md:block hidden z-10" />
          
          {/* Top-to-bottom gradient on mobile: dark at the top for text readability, transparent at the bottom for the kicking action/ball */}
          <div className="absolute inset-0 bg-gradient-to-t from-gallo-black/80 via-gallo-black/25 to-transparent md:hidden block z-10" />
          
          {/* Extremely soft bottom-up gradient to blend with the next section, keeping it transparent enough so the ball at the bottom is fully visible */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gallo-black/40 z-10" />
          
          {/* Dynamic spot lights */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gallo-green/10 rounded-full blur-[100px] z-10" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gallo-gold/5 rounded-full blur-[100px] z-10" />
        </div>

        {/* Text Content Layer - Placed on top of background image (z-30) */}
        <div className="container mx-auto max-w-6xl z-30 w-full relative">
          <div className="max-w-2xl space-y-6 flex flex-col justify-center items-start text-left px-4 md:px-8">
            <div className="hero-title-main">
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-gallo-white uppercase leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                <span className="text-gallo-gold block">La mia</span>
                <span className="font-light italic text-gallo-white block my-1">piccola</span>
                <span className="text-gallo-gold font-black block">storia</span>
              </h1>
            </div>

            <div className="hero-subtitle-main max-w-2xl">
              <p className="text-lg sm:text-2xl md:text-3xl text-gallo-gold-soft font-light italic leading-relaxed font-display drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                "{t('hero.subtitlePart1')}
                <span className="block mt-1 sm:mt-2 text-gallo-gold font-medium">
                  {t('hero.subtitlePart2')}"
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Scroll indicator - Centered at the bottom (z-30) */}
        <div 
          className="hero-scroll-btn absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center cursor-pointer"
          onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-[9px] uppercase tracking-widest text-gallo-gold-soft mb-1 drop-shadow">
            {t('hero.scrollText')}
          </span>
          <ArrowDown className="w-3 h-3 text-gallo-gold animate-bounce" />
        </div>
      </section>

      {/* Stats Counter / Highlights Section - Redesigned as a vertical thread timeline */}
      <section id="stats" className="py-24 relative bg-gallo-black-card border-y border-gallo-gold/10 overflow-hidden">
        {/* Dynamic ambient lights */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-gallo-green/10 rounded-full blur-3xl -z-10" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-gallo-gold/5 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4 max-w-4xl relative">
          
          {/* Vertical line running down the timeline thread */}
          <div className="absolute left-[38px] sm:left-[48px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-gallo-gold/60 via-gallo-green/20 to-gallo-gold/60 z-0" />

          <div className="space-y-12 relative z-10">
            
            {/* Stat Item 1: Goals */}
            <div className="relative pl-16 sm:pl-24 min-h-[100px] flex items-center stat-card-anim">
              {/* Circular Badge on the line */}
              <div className="absolute left-[15px] sm:left-[25px] w-[46px] h-[46px] rounded-full border border-gallo-gold bg-[#0e271a] flex items-center justify-center text-gallo-gold shadow-md shadow-black/50 z-20 hover:scale-110 transition-transform duration-300">
                <Target className="w-5 h-5 text-gallo-gold" />
              </div>
              
              {/* Card next to it */}
              <div 
                onMouseMove={handle3DTilt}
                onMouseLeave={reset3DTilt}
                className="w-full p-6 sm:p-8 bg-gallo-black/60 border border-gallo-gold/10 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-sm cursor-pointer shadow-lg shadow-black/30 hover:border-gallo-gold/30 transition-all duration-300"
              >
                <div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-gallo-white tracking-tight mb-1">
                    100+
                  </h3>
                  <p className="text-gallo-gold font-bold text-sm tracking-wide uppercase font-display">
                    {t('stats.goals')}
                  </p>
                </div>
                <div className="md:max-w-md">
                  <p className="text-xs sm:text-sm text-gallo-gold-soft leading-relaxed font-light">
                    {t('stats.goalsDesc')}
                  </p>
                </div>
              </div>
            </div>

            {/* Stat Item 2: Countries */}
            <div className="relative pl-16 sm:pl-24 min-h-[100px] flex items-center stat-card-anim">
              {/* Circular Badge on the line */}
              <div className="absolute left-[15px] sm:left-[25px] w-[46px] h-[46px] rounded-full border border-gallo-gold bg-[#0e271a] flex items-center justify-center text-gallo-gold shadow-md shadow-black/50 z-20 hover:scale-110 transition-transform duration-300">
                <Globe className="w-5 h-5 text-gallo-gold" />
              </div>
              
              {/* Card next to it */}
              <div 
                onMouseMove={handle3DTilt}
                onMouseLeave={reset3DTilt}
                className="w-full p-6 sm:p-8 bg-gallo-black/60 border border-gallo-gold/10 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-sm cursor-pointer shadow-lg shadow-black/30 hover:border-gallo-gold/30 transition-all duration-300"
              >
                <div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-gallo-white tracking-tight mb-1">
                    3
                  </h3>
                  <p className="text-gallo-gold font-bold text-sm tracking-wide uppercase font-display">
                    {t('stats.countries')}
                  </p>
                </div>
                <div className="md:max-w-md">
                  <p className="text-xs sm:text-sm text-gallo-gold-soft leading-relaxed font-light">
                    {t('stats.countriesDesc')}
                  </p>
                </div>
              </div>
            </div>

            {/* Stat Item 3: Promotions */}
            <div className="relative pl-16 sm:pl-24 min-h-[100px] flex items-center stat-card-anim">
              {/* Circular Badge on the line - highlighted like the third circle in screenshot */}
              <div className="absolute left-[15px] sm:left-[25px] w-[46px] h-[46px] rounded-full border border-gallo-gold bg-gallo-gold flex items-center justify-center text-gallo-black shadow-md shadow-black/50 z-20 hover:scale-110 transition-transform duration-300">
                <Trophy className="w-5 h-5 text-gallo-black" />
              </div>
              
              {/* Card next to it */}
              <div 
                onMouseMove={handle3DTilt}
                onMouseLeave={reset3DTilt}
                className="w-full p-6 sm:p-8 bg-gallo-black/60 border border-gallo-gold/15 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-sm cursor-pointer shadow-lg shadow-black/30 hover:border-gallo-gold/30 transition-all duration-300"
              >
                <div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-gallo-white tracking-tight mb-1">
                    2
                  </h3>
                  <p className="text-gallo-gold font-bold text-sm tracking-wide uppercase font-display">
                    {t('stats.promotions')}
                  </p>
                </div>
                <div className="md:max-w-md">
                  <p className="text-xs sm:text-sm text-gallo-gold-soft leading-relaxed font-light">
                    {t('stats.promotionsDesc')}
                  </p>
                </div>
              </div>
            </div>

            {/* Stat Item 4: Seasons */}
            <div className="relative pl-16 sm:pl-24 min-h-[100px] flex items-center stat-card-anim">
              {/* Circular Badge on the line */}
              <div className="absolute left-[15px] sm:left-[25px] w-[46px] h-[46px] rounded-full border border-gallo-gold bg-[#0e271a] flex items-center justify-center text-gallo-gold shadow-md shadow-black/50 z-20 hover:scale-110 transition-transform duration-300">
                <Calendar className="w-5 h-5 text-gallo-gold" />
              </div>
              
              {/* Card next to it */}
              <div 
                onMouseMove={handle3DTilt}
                onMouseLeave={reset3DTilt}
                className="w-full p-6 sm:p-8 bg-gallo-black/60 border border-gallo-gold/10 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-sm cursor-pointer shadow-lg shadow-black/30 hover:border-gallo-gold/30 transition-all duration-300"
              >
                <div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-gallo-white tracking-tight mb-1">
                    15+
                  </h3>
                  <p className="text-gallo-gold font-bold text-sm tracking-wide uppercase font-display">
                    {t('stats.seasons')}
                  </p>
                </div>
                <div className="md:max-w-md">
                  <p className="text-xs sm:text-sm text-gallo-gold-soft leading-relaxed font-light">
                    {t('stats.seasonsDesc')}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Narrative Biography Sections */}
      <section id="biografia" className="py-28 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          
          {/* Section Heading */}
          <div className="text-center mb-24">
            <span className="text-xs font-bold uppercase tracking-widest text-gallo-gold flex items-center justify-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-gallo-gold" /> BIOGRAFIA <Sparkles className="w-4 h-4 text-gallo-gold" />
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase text-gallo-white font-display">
              {t('sections.biographyHeading')}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gallo-gold to-transparent mx-auto mt-4" />
          </div>

          {/* 1. O Menino de Pesqueira */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-32">
            <div className="lg:col-span-7 space-y-6 narrative-fade-left">
              <span className="text-gallo-gold font-bold tracking-wider text-xs uppercase flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {t('sections.pesqueira.subtitle')}
              </span>
              <h3 className="text-3xl sm:text-4xl font-black uppercase text-gallo-white tracking-tight">
                {t('sections.pesqueira.title')}
              </h3>
              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg">
                {t('sections.pesqueira.text1')}
              </p>
              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg">
                {t('sections.pesqueira.text2')}
              </p>
            </div>
            <div className="lg:col-span-5 relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-gallo-green to-gallo-gold opacity-10 blur-2xl group-hover:opacity-20 transition duration-500 rounded-3xl pointer-events-none" />
              <div 
                onMouseMove={handle3DTilt}
                onMouseLeave={reset3DTilt}
                className="relative transition-all duration-300 cursor-pointer"
              >
                <img
                  src="/images/brasil/b2.JPEG"
                  alt="Kallebe Gallo Infância"
                  className="w-full h-80 object-contain rounded-[40%] group-hover:scale-102 transition duration-500"
                />
              </div>
            </div>
          </div>

          {/* 2. A Aventura no Futebol Brasileiro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-32">
            <div className="lg:col-span-5 lg:order-2 space-y-6">
              <span className="text-gallo-gold font-bold tracking-wider text-xs uppercase flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {t('sections.brazil.subtitle')}
              </span>
              <h3 className="text-3xl sm:text-4xl font-black uppercase text-gallo-white tracking-tight">
                {t('sections.brazil.title')}
              </h3>
              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg">
                {t('sections.brazil.text1')}
              </p>
              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg">
                {t('sections.brazil.text2')}
              </p>
              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg">
                {t('sections.brazil.text3')}
              </p>
            </div>
            <div className="lg:col-span-7 lg:order-1 relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-gallo-green to-gallo-gold opacity-10 blur-2xl group-hover:opacity-20 transition duration-500 rounded-3xl pointer-events-none" />
              <div 
                onMouseMove={handle3DTilt}
                onMouseLeave={reset3DTilt}
                className="relative transition-all duration-300 cursor-pointer"
              >
                <div className="grid grid-cols-2 gap-3">
                  <img 
                    src="/images/brasil/b4.JPEG" 
                    alt="Porto de Caruaru Kallebe" 
                    className="w-full h-48 object-contain rounded-xl hover:scale-102 transition duration-300"
                  />
                  <img 
                    src="/images/brasil/b5.JPEG" 
                    alt="Kallebe Gallo Grêmio/Ypiranga" 
                    className="w-full h-48 object-contain rounded-xl hover:scale-102 transition duration-300"
                  />
                  <img 
                    src="/images/brasil/b6.JPEG" 
                    alt="Kallebe Gallo Atacante" 
                    className="w-full h-48 object-contain rounded-xl hover:scale-102 transition duration-300"
                  />
                  <img
                    src="/images/brasil/b1.JPEG"
                    alt="Kallebe Gallo Entrevista"
                    className="w-full h-48 object-contain rounded-xl hover:scale-102 transition duration-300"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3. A Chegada à Europa */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-32">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-gallo-gold font-bold tracking-wider text-xs uppercase flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {t('sections.europe.subtitle')}
              </span>
              <h3 className="text-3xl sm:text-4xl font-black uppercase text-gallo-white tracking-tight">
                {t('sections.europe.title')}
              </h3>
              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg">
                {t('sections.europe.text1')}
              </p>
              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg">
                {t('sections.europe.text2')}
              </p>
            </div>
            <div className="lg:col-span-5 relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-gallo-green to-gallo-gold opacity-10 blur-2xl group-hover:opacity-20 transition duration-500 rounded-3xl pointer-events-none" />
              <div 
                onMouseMove={handle3DTilt}
                onMouseLeave={reset3DTilt}
                className="relative transition-all duration-300 cursor-pointer"
              >
                <img 
                  src="/images/italia/it.JPEG" 
                  alt="Kallebe Gallo Itália" 
                  className="w-full h-80 object-contain rounded-2xl group-hover:scale-102 transition duration-500" 
                />
              </div>
            </div>
          </div>

          {/* 4. O Auge no Ticino */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-8">
            <div className="lg:col-span-5 lg:order-2 space-y-6">
              <span className="text-gallo-gold font-bold tracking-wider text-xs uppercase flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {t('sections.ticino.subtitle')}
              </span>
              <h3 className="text-3xl sm:text-4xl font-black uppercase text-gallo-white tracking-tight">
                {t('sections.ticino.title')}
              </h3>
              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg">
                {t('sections.ticino.text1')}
              </p>
              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg">
                {t('sections.ticino.text2')}
              </p>
              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg">
                {t('sections.ticino.text3')}
              </p>
            </div>
            <div className="lg:col-span-7 lg:order-1 relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-gallo-green to-gallo-gold opacity-10 blur-2xl group-hover:opacity-20 transition duration-500 rounded-3xl pointer-events-none" />
              <div 
                onMouseMove={handle3DTilt}
                onMouseLeave={reset3DTilt}
                className="relative transition-all duration-300 cursor-pointer"
              >
                <div className="grid grid-cols-3 gap-3">
                  <img 
                    src="/images/mendrisio/2.JPEG" 
                    alt="Mendrisio Kallebe" 
                    className="w-full h-36 object-contain rounded-lg hover:scale-102 transition duration-300"
                  />
                  <img 
                    src="/images/arbedo/a3.JPEG" 
                    alt="Arbedo Kallebe" 
                    className="w-full h-36 object-contain rounded-lg hover:scale-102 transition duration-300"
                  />
                  <img 
                    src="/images/moderna/m3.jpeg" 
                    alt="Moderna Kallebe" 
                    className="w-full h-36 object-contain rounded-lg hover:scale-102 transition duration-300"
                  />
                  <img 
                    src="/images/agno/12.JPEG" 
                    alt="Agno Kallebe" 
                    className="w-full h-36 object-contain rounded-lg hover:scale-102 transition duration-300"
                  />
                  <img 
                    src="/images/ravecchia/r3.JPG" 
                    alt="Ravecchia Kallebe" 
                    className="w-full h-36 object-contain rounded-lg hover:scale-102 transition duration-300"
                  />
                  <img 
                    src="/images/claro/c1.JPG" 
                    alt="Claro Kallebe" 
                    className="w-full h-36 object-contain rounded-lg hover:scale-102 transition duration-300"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Interactive Career Timeline Section */}
      <section id="timeline" className="py-24 bg-gallo-black-card border-y border-gallo-gold/10 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gallo-green/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gallo-gold/5 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4 max-w-5xl">
          
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-gallo-gold flex items-center justify-center gap-2 mb-3">
              <Calendar className="w-4 h-4 text-gallo-gold" /> CRONOLOGIA <Calendar className="w-4 h-4 text-gallo-gold" />
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase text-gallo-white tracking-tight font-display">
              {t('timeline.title')}
            </h2>
            <p className="text-sm text-gallo-gold-soft mt-3 font-light">
              {t('timeline.subtitle')}
            </p>
          </div>

          {/* Elegant Country Tabs Selector */}
          <div className="flex justify-center p-1 bg-gallo-black/60 border border-gallo-gold/20 rounded-full max-w-lg mx-auto mb-16 relative">
            <button
              type="button"
              onClick={() => setActiveTab('brazil')}
              className={`flex-1 py-3 px-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 z-10 relative ${
                activeTab === 'brazil' ? 'text-gallo-black font-extrabold' : 'text-gallo-gold-soft hover:text-gallo-white'
              }`}
            >
              {activeTab === 'brazil' && (
                <motion.div
                  layoutId="activeTimelineTab"
                  className="absolute inset-0 bg-gallo-gold rounded-full"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-20 flex items-center justify-center gap-2">
                <BrazilFlag className="w-4 h-4 rounded-full shrink-0" />
                <span>Brasil</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('italy')}
              className={`flex-1 py-3 px-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 z-10 relative ${
                activeTab === 'italy' ? 'text-gallo-black font-extrabold' : 'text-gallo-gold-soft hover:text-gallo-white'
              }`}
            >
              {activeTab === 'italy' && (
                <motion.div
                  layoutId="activeTimelineTab"
                  className="absolute inset-0 bg-gallo-gold rounded-full"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-20 flex items-center justify-center gap-2">
                <ItalyFlag className="w-4 h-4 rounded-full shrink-0" />
                <span>Itália</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('switzerland')}
              className={`flex-1 py-3 px-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 z-10 relative ${
                activeTab === 'switzerland' ? 'text-gallo-black font-extrabold' : 'text-gallo-gold-soft hover:text-gallo-white'
              }`}
            >
              {activeTab === 'switzerland' && (
                <motion.div
                  layoutId="activeTimelineTab"
                  className="absolute inset-0 bg-gallo-gold rounded-full"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-20 flex items-center justify-center gap-2">
                <SwissFlag className="w-4 h-4 rounded-full shrink-0" />
                <span>Suíça</span>
              </span>
            </button>
          </div>

          {/* Timeline Cards Container */}
          <div className="relative border-l border-gallo-gold/20 pl-8 ml-4 sm:ml-8 space-y-12">
            <AnimatePresence mode="wait">
              {activeTab === 'brazil' && (
                <motion.div
                  key="brazil"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-12"
                >
                  <TimelineItem year="1991 - 2007" title={t('timeline.events.ev1.title')} desc={t('timeline.events.ev1.desc')} icon={<User />} />
                  <TimelineItem year="2008 - 2010" title={t('timeline.events.ev2.title')} desc={t('timeline.events.ev2.desc')} icon={<Trophy />} />
                  <TimelineItem year="2011 - 2012" title={t('timeline.events.ev3.title')} desc={t('timeline.events.ev3.desc')} icon={<Sparkles />} />
                  <TimelineItem year="2013" title={t('timeline.events.ev4.title')} desc={t('timeline.events.ev4.desc')} icon={<Trophy />} />
                </motion.div>
              )}

              {activeTab === 'italy' && (
                <motion.div
                  key="italy"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-12"
                >
                  <TimelineItem year="2013 - 2014" title={t('timeline.events.ev5.title')} desc={t('timeline.events.ev5.desc')} icon={<Globe />} />
                  <TimelineItem year="2014" title={t('timeline.events.ev6.title')} desc={t('timeline.events.ev6.desc')} icon={<Trophy />} />
                  <TimelineItem year="2014 - 2015" title={t('timeline.events.ev7.title')} desc={t('timeline.events.ev7.desc')} icon={<Sparkles />} />
                </motion.div>
              )}

              {activeTab === 'switzerland' && (
                <motion.div
                  key="switzerland"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-12"
                >
                  <TimelineItem year="2015 - 2017" title={t('timeline.events.ev8.title')} desc={t('timeline.events.ev8.desc')} icon={<Trophy />} />
                  <TimelineItem year="2018 - 2021" title={t('timeline.events.ev9.title')} desc={t('timeline.events.ev9.desc')} icon={<Sparkles />} />
                  <TimelineItem year="2022 - 2025" title={t('timeline.events.ev10.title')} desc={t('timeline.events.ev10.desc')} icon={<Trophy />} highlight />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Clubs Visited Section - Displaying official record of clubs */}
      <section id="clubes" className="py-24 relative overflow-hidden bg-gallo-black">
        {/* Soft background glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gallo-green/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gallo-gold/5 rounded-full blur-[120px] -z-10" />

        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text details */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-gallo-gold font-bold tracking-wider text-xs uppercase flex items-center gap-2">
                <Globe className="w-4 h-4 text-gallo-gold" /> {t('sections.clubs.subtitle')}
              </span>
              <h3 className="text-3xl sm:text-4xl font-black uppercase text-gallo-white tracking-tight">
                {t('sections.clubs.title')}
              </h3>
              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg">
                {t('sections.clubs.text1')}
              </p>
            </div>
            {/* Image card */}
            <div className="lg:col-span-6 relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-gallo-green to-gallo-gold opacity-10 blur-2xl group-hover:opacity-20 transition duration-500 rounded-3xl pointer-events-none" />
              <div 
                onMouseMove={handle3DTilt}
                onMouseLeave={reset3DTilt}
                className="relative transition-all duration-300 cursor-pointer overflow-hidden rounded-2xl border border-gallo-gold/15 bg-gallo-black-card p-2"
              >
                <img 
                  src="/images/stat/Screenshot 2026-05-21 201805.png" 
                  alt={t('sections.clubs.title')} 
                  className="w-full h-auto object-cover rounded-xl group-hover:scale-102 transition duration-500" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faith & Purpose Section (João 8:36) - Centralized texts as requested */}
      <section id="faith-section" className="py-28 relative overflow-hidden bg-gallo-black">
        {/* Glow ambient background mimicking cathedral or spiritual solemn lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-radial-gradient from-gallo-green/20 via-gallo-gold/5 to-transparent rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4 max-w-4xl text-center">
          
          <div 
            onMouseMove={handle3DTilt}
            onMouseLeave={reset3DTilt}
            className="faith-card-anim p-10 sm:p-16 bg-gallo-black-card/90 gallo-glow-border rounded-tl-[64px] rounded-br-[64px] rounded-tr-3xl rounded-bl-3xl backdrop-blur-sm relative transition-all duration-300 shadow-2xl cursor-pointer"
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 p-4 bg-gallo-gold rounded-full text-gallo-black shadow-lg">
              <Quote className="w-6 h-6" />
            </div>

            <div className="mb-10 text-gallo-white italic text-2xl sm:text-4xl font-extrabold tracking-tight leading-relaxed font-display mt-4 text-center">
              {t('sections.faith.verse')}
            </div>

            <div className="text-gallo-gold font-bold uppercase tracking-widest text-sm mb-12 flex items-center justify-center gap-2">
              <BookOpen className="w-4 h-4 text-gallo-gold" /> {t('sections.faith.verseRef')}
            </div>

            <div className="w-16 h-0.5 bg-gallo-gold/30 mx-auto mb-10" />

            <h3 className="text-xl sm:text-2xl font-black uppercase text-gallo-white tracking-widest mb-6 text-center">
              {t('sections.faith.title')}
            </h3>

            {/* Completely centered paragraph blocks at bottom of the section */}
            <div className="max-w-2xl mx-auto space-y-6 text-center">
              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg text-center mx-auto text-balance">
                {t('sections.faith.text1')}
              </p>
              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg text-center mx-auto text-balance">
                {t('sections.faith.text3')}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* AC Ravecchia Tribute Section */}
      <section id="tribute" className="py-24 bg-gallo-black-card border-y border-gallo-gold/10 relative overflow-hidden">
        {/* Soft background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gallo-gold/5 rounded-full blur-[100px] -z-10" />

        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Tribute Image */}
            <div className="lg:col-span-5 relative group lg:order-1">
              <div className="absolute inset-0 bg-gradient-to-tr from-gallo-green to-gallo-gold opacity-15 blur-2xl group-hover:opacity-25 transition duration-500 rounded-3xl pointer-events-none" />
              <div 
                onMouseMove={handle3DTilt}
                onMouseLeave={reset3DTilt}
                className="relative p-2 bg-gallo-black-card border border-gallo-gold/25 rounded-tl-[64px] rounded-br-[64px] rounded-tr-3xl rounded-bl-3xl overflow-hidden shadow-2xl cursor-pointer"
              >
                <img 
                  src="/images/ravecchia/r5.jpg" 
                  alt={t('sections.tribute.title')} 
                  className="w-full h-[400px] object-cover bg-gallo-black/20 rounded-tl-[58px] rounded-br-[58px] rounded-tr-[24px] rounded-bl-[24px] group-hover:scale-102 transition duration-500" 
                />
              </div>
            </div>

            {/* Tribute Details */}
            <div className="lg:col-span-7 space-y-6 lg:order-2">
              <span className="text-gallo-gold font-bold tracking-wider text-xs uppercase flex items-center gap-2">
                <Trophy className="w-4 h-4 text-gallo-gold" /> {t('sections.tribute.subtitle')}
              </span>
              <h3 className="text-3xl sm:text-4xl font-black uppercase text-gallo-white tracking-tight">
                {t('sections.tribute.title')}
              </h3>
              
              <div className="p-6 sm:p-8 bg-gallo-black/60 border-l-4 border-gallo-gold rounded-r-2xl relative overflow-hidden backdrop-blur-sm shadow-lg my-6">
                <Quote className="absolute -top-4 -right-4 w-24 h-24 text-gallo-gold/5 pointer-events-none" />
                <p className="text-gallo-white italic text-lg sm:text-2xl font-bold leading-relaxed mb-4 font-display">
                  "IL CUORE TI RIPORTA A CASA DALLA TUA FAMIGLIA IN BRASILE, MA QUI NE LASCI UN' ALTRA CHE TI VORRÀ SEMPRE BENE.<br/>
                  <span className="text-gallo-gold block mt-2">PER SEMPRE UNO NOI."</span>
                </p>
                <p className="text-xs text-gallo-gold-soft uppercase tracking-widest font-semibold">— AC RAVECCHIA</p>
              </div>

              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg">
                {t('sections.tribute.text1')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Grid Image Gallery Section - Redesigned to be object-contain to never crop images, with asymmetric border designs */}
      <section className="py-24 bg-gallo-black-card border-y border-gallo-gold/10">
        <div className="container mx-auto px-4 max-w-6xl">
          
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-gallo-gold flex items-center justify-center gap-2 mb-3">
              <Trophy className="w-4 h-4 text-gallo-gold" /> GALERIA <Trophy className="w-4 h-4 text-gallo-gold" />
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase text-gallo-white tracking-tight font-display">
              {t('gallery.title')}
            </h2>
            <p className="text-sm text-gallo-gold-soft mt-3 font-light">
              {t('gallery.subtitle')}
            </p>
          </div>

          {/* Modern Infinite Horizontal Conveyor Belt ("Esteira") Gallery */}
          <div 
            className="relative w-full overflow-hidden py-10 bg-gallo-black/40 rounded-3xl border border-gallo-gold/10 backdrop-blur-sm"
          >
            {/* Ambient edge shadows for premium look */}
            <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-gallo-black-card to-transparent z-20 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-gallo-black-card to-transparent z-20 pointer-events-none" />

            <style dangerouslySetInnerHTML={{__html: `
              @keyframes marquee {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .animate-marquee-track {
                display: flex;
                width: max-content;
                animation: marquee 65s linear infinite;
              }
              .animate-marquee-track:hover {
                animation-play-state: paused;
              }
            `}} />

            <div className="animate-marquee-track flex gap-6">
              {getMarqueeItems(galleryImages).map((image, idx) => (
                <div
                  key={`${image.url}-${idx}`}
                  onMouseMove={handle3DTilt}
                  onMouseLeave={reset3DTilt}
                  className="group relative w-64 sm:w-80 h-48 sm:h-60 overflow-hidden cursor-pointer transition-all duration-300 rounded-2xl flex-shrink-0 shadow-lg shadow-black/50"
                  onClick={() => openLightbox(galleryImages.findIndex(img => img.url === image.url))}
                >
                  {/* Gallery Card Image */}
                  <div className="w-full h-full overflow-hidden rounded-2xl">
                    <img 
                      src={image.url} 
                      alt={t(image.caption)} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>

                  {/* Premium Hover Overlay */}
                  <div className="absolute inset-0 bg-gallo-black/85 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-between p-5 z-10">
                    <span className="self-start px-2.5 py-1 bg-gallo-gold/20 border border-gallo-gold/40 rounded text-[10px] font-bold text-gallo-gold uppercase tracking-widest">
                      {image.category}
                    </span>
                    <div className="flex items-center justify-between">
                      <p className="text-xs sm:text-sm font-semibold text-gallo-white uppercase tracking-wide truncate pr-4">
                        {t(image.caption)}
                      </p>
                      <ZoomIn className="w-5 h-5 text-gallo-gold shrink-0 animate-pulse" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Epilogue / Family & Gratitude Section */}
      <section className="py-28 relative bg-gallo-black overflow-hidden">
        <div className="container mx-auto px-4 max-w-5xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-gallo-green to-gallo-gold opacity-15 blur-xl group-hover:opacity-25 transition duration-500 rounded-3xl" />
              <div 
                onMouseMove={handle3DTilt}
                onMouseLeave={reset3DTilt}
                className="relative p-2 bg-gallo-black-card border border-gallo-gold/25 rounded-tl-[64px] rounded-br-[64px] rounded-tr-3xl rounded-bl-3xl overflow-hidden shadow-2xl cursor-pointer"
              >
                <img 
                  src="/images/ravecchia/familia.JPG" 
                  alt="Kallebe Gallo Família" 
                  className="w-full h-[400px] object-contain bg-gallo-black/20 rounded-tl-[58px] rounded-br-[58px] rounded-tr-[24px] rounded-bl-[24px] group-hover:scale-102 transition duration-500" 
                />
                <div className="absolute bottom-4 left-4 right-4 bg-gallo-black/85 border border-gallo-gold/20 p-3 rounded-xl backdrop-blur-sm text-center">
                  <p className="text-xs text-gallo-gold font-semibold uppercase tracking-wide">
                    {t('gallery.capFamilia')}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <span className="text-xs font-bold uppercase tracking-widest text-gallo-gold flex items-center gap-2">
                <Heart className="w-4 h-4 text-gallo-gold" /> {t('sections.graces.title')}
              </span>
              
              <h2 className="text-3xl sm:text-4xl font-black uppercase text-gallo-white tracking-tight">
                {t('sections.graces.subtitle')}
              </h2>

              <p className="text-gallo-gold-soft leading-relaxed font-light text-base sm:text-lg">
                {t('sections.graces.intro')}
              </p>

              <div className="space-y-6 mt-6">
                <div className="border-l-2 border-gallo-gold pl-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-gallo-gold mb-1">DEUS PAI</h4>
                  <p className="text-sm text-gallo-gold-soft font-light leading-relaxed">{t('sections.graces.god')}</p>
                </div>

                <div className="border-l-2 border-gallo-gold pl-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-gallo-gold mb-1">THALYTA (ESPOSA)</h4>
                  <p className="text-sm text-gallo-gold-soft font-light leading-relaxed">{t('sections.graces.wife')}</p>
                </div>

                <div className="border-l-2 border-gallo-gold pl-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-gallo-gold mb-1">ESTHER & EMANUEL (FILHOS)</h4>
                  <p className="text-sm text-gallo-gold-soft font-light leading-relaxed">{t('sections.graces.kids')}</p>
                </div>
              </div>

              <div className="pt-8">
                <span className="text-xs text-gallo-gold-soft uppercase tracking-widest italic">{t('sections.graces.signature')}</span>
                <h3 className="text-3xl font-signature text-gallo-gold font-light mt-1 select-none brand-signature">
                  {t('sections.graces.name')}
                </h3>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gallo-black border-t border-gallo-gold/10 text-center">
        <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 sm:grid-cols-3 items-center gap-6">
          <p className="text-xs text-gallo-gold-soft uppercase tracking-widest text-center sm:text-left">
            © {new Date().getFullYear()} {t('sections.graces.name')}. Todos os direitos reservados.
          </p>

          <a
            href="https://www.etzahweb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-gallo-gold-soft hover:text-gallo-gold uppercase tracking-widest transition-colors justify-self-center"
          >
            {t('common.webdesigner')}
          </a>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-4 py-2 border border-gallo-gold/20 hover:border-gallo-gold text-gallo-gold-soft hover:text-gallo-gold rounded-lg text-xs font-bold uppercase tracking-wider transition-all justify-self-center sm:justify-self-end"
          >
            {t('common.backToTop')}
          </button>
        </div>
      </footer>

      {/* Lightbox / Modal Modal Image Viewer */}
      <AnimatePresence>
        {selectedImageIdx !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-center items-center p-4 select-none"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label={t('common.closeImage')}
              className="absolute top-6 right-6 p-3 text-gallo-gold-soft hover:text-gallo-gold transition z-50 rounded-full bg-gallo-black-card border border-gallo-gold/10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Navigator */}
            <button
              type="button"
              onClick={prevImage}
              aria-label={t('common.previousImage')}
              className="absolute left-4 sm:left-8 p-3 text-gallo-gold-soft hover:text-gallo-gold transition z-50 rounded-full bg-gallo-black-card border border-gallo-gold/10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Right Navigator */}
            <button
              type="button"
              onClick={nextImage}
              aria-label={t('common.nextImage')}
              className="absolute right-4 sm:right-8 p-3 text-gallo-gold-soft hover:text-gallo-gold transition z-50 rounded-full bg-gallo-black-card border border-gallo-gold/10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image Viewer Container */}
            <div className="relative max-w-4xl max-h-[75vh] flex flex-col items-center">
              <motion.img 
                key={galleryImages[selectedImageIdx].url}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={galleryImages[selectedImageIdx].url} 
                alt={t(galleryImages[selectedImageIdx].caption)} 
                className="max-w-full max-h-[70vh] object-contain rounded-xl border border-gallo-gold/15 shadow-2xl"
              />
            </div>

            {/* Description & Index Counter */}
            <div className="mt-8 text-center max-w-2xl px-4">
              <span className="px-2.5 py-1 bg-gallo-gold/15 border border-gallo-gold/30 rounded text-[10px] font-bold text-gallo-gold uppercase tracking-widest mb-3 inline-block">
                {galleryImages[selectedImageIdx].category}
              </span>
              <p className="text-lg font-bold text-gallo-white uppercase tracking-wider mb-1 font-display">
                {t(galleryImages[selectedImageIdx].caption)}
              </p>
              <p className="text-xs text-gallo-gold-soft uppercase tracking-widest font-semibold">
                {selectedImageIdx + 1} / {galleryImages.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}

// Internal reusable TimelineItem Component
interface TimelineItemProps {
  year: string
  title: string
  desc: string
  icon: React.ReactNode
  highlight?: boolean
}

function TimelineItem({ year, title, desc, icon, highlight = false }: TimelineItemProps) {
  // 3D Tilt Event Handlers for timeline cards
  const handle3DTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((centerY - y) / centerY) * 5 // softer tilt on list items
    const rotateY = ((x - centerX) / centerX) * 5
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`
    card.style.transition = 'transform 0.1s ease'
  }

  const reset3DTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    card.style.transition = 'transform 0.5s ease'
  }

  return (
    <div className="relative">
      {/* Icon Node floating on the timeline vertical border */}
      <div className={`absolute -left-[45px] sm:-left-[53px] p-2 sm:p-2.5 rounded-full border text-gallo-black ${
        highlight 
          ? 'bg-gallo-gold border-gallo-gold animate-pulse shadow-lg shadow-gallo-gold/30' 
          : 'bg-gallo-green border-gallo-gold text-gallo-gold'
      }`}>
        <div className="w-4 sm:w-5 h-4 sm:h-5 flex items-center justify-center">
          {icon}
        </div>
      </div>

      <div 
        onMouseMove={handle3DTilt}
        onMouseLeave={reset3DTilt}
        className={`p-6 sm:p-8 rounded-2xl bg-gallo-black/60 border backdrop-blur-sm transition-all duration-300 cursor-pointer ${
          highlight 
            ? 'border-gallo-gold bg-gallo-black-card/90 shadow-lg shadow-gallo-gold/5' 
            : 'border-gallo-gold/10 hover:border-gallo-gold/30'
        }`}
      >
        <span className="text-xs font-extrabold uppercase tracking-widest text-gallo-gold mb-2 block font-display">
          {year}
        </span>
        <h4 className="text-xl sm:text-2xl font-black uppercase text-gallo-white tracking-tight mb-3">
          {title}
        </h4>
        <p className="text-sm text-gallo-gold-soft leading-relaxed font-light">
          {desc}
        </p>
      </div>
    </div>
  )
}
