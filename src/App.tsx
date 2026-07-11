import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Scissors, Phone, MapPin, Clock, Instagram, Facebook, Check,
  ChevronLeft, ChevronRight, Star, Sparkles, Heart, Info, Menu,
  X, Copy, MessageSquare, Calendar, ArrowRight, Award, Coffee, Eye, Shield
} from 'lucide-react';
import { SERVICES, REVIEWS, GALLERY_ITEMS, OPENING_HOURS, Service, GalleryItem } from './data';
import BookingModal from './components/BookingModal';
import GalleryLightbox from './components/GalleryLightbox';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState<number | null>(null);
  const [activeReviewIndex, setActiveReviewIndex] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);

  // Status for dynamic open/closed badge
  const [salonStatus, setSalonStatus] = useState({ isOpen: false, text: '' });

  // Update open status based on current Polish local time
  useEffect(() => {
    const checkOpenStatus = () => {
      // Create date object reflecting Poland timezone (CET/CEST)
      // Since Node runs in UTC/some cloud region, we can format a string in Europe/Warsaw
      try {
        const polandTimeString = new Date().toLocaleString("en-US", { timeZone: "Europe/Warsaw" });
        const polandDate = new Date(polandTimeString);
        
        const dayIndex = polandDate.getDay(); // 0 = Sunday, 1 = Monday, ...
        const hours = polandDate.getHours();
        const minutes = polandDate.getMinutes();
        const currentTimeInMinutes = hours * 60 + minutes;

        // Find today's hours
        const todayHours = OPENING_HOURS.find(o => o.dayIndex === dayIndex);

        if (!todayHours || todayHours.closed || !todayHours.openTime || !todayHours.closeTime) {
          // If Sunday or closed
          setSalonStatus({
            isOpen: false,
            text: 'Zamknięte • Zapraszamy od poniedziałku od 09:00'
          });
          return;
        }

        const [openH, openM] = todayHours.openTime.split(':').map(Number);
        const [closeH, closeM] = todayHours.closeTime.split(':').map(Number);

        const openMinutes = openH * 60 + openM;
        const closeMinutes = closeH * 60 + closeM;

        if (currentTimeInMinutes >= openMinutes && currentTimeInMinutes < closeMinutes) {
          setSalonStatus({
            isOpen: true,
            text: `Otwarte teraz • Zapraszamy do ${todayHours.closeTime}`
          });
        } else {
          // Calculate when next opens
          let nextText = 'Zamknięte';
          if (currentTimeInMinutes < openMinutes) {
            nextText = `Zamknięte • Otwieramy dzisiaj o ${todayHours.openTime}`;
          } else {
            // After close, check next day
            const nextDayIndex = (dayIndex + 1) % 7;
            const nextDay = OPENING_HOURS.find(o => o.dayIndex === nextDayIndex);
            if (nextDay && !nextDay.closed) {
              nextText = `Zamknięte • Zapraszamy jutro od ${nextDay.openTime}`;
            } else {
              nextText = `Zamknięte • Zapraszamy w poniedziałek od 09:00`;
            }
          }
          setSalonStatus({ isOpen: false, text: nextText });
        }
      } catch (e) {
        // Fallback if timezone conversion fails
        setSalonStatus({ isOpen: true, text: 'Otwarte w standardowych godzinach' });
      }
    };

    checkOpenStatus();
    // Refresh check every minute
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenBooking = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleCopyPhoneNumber = () => {
    navigator.clipboard.writeText('539682723');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  // Filtering services
  const filteredServices = SERVICES.filter(service => {
    if (activeCategory === 'all') return true;
    return service.category === activeCategory;
  });



  // Next/prev for reviews
  const nextReview = () => {
    setActiveReviewIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setActiveReviewIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  // Quick navigation helpers
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-rose-light selection:text-rose-dark antialiased" id="home">
      
      {/* Dynamic Promotion Top Bar */}
      <div className="bg-neutral-950 text-white text-[11px] py-2 px-4 text-center tracking-widest font-sans border-b border-white/5 uppercase flex items-center justify-center gap-3">
        <span className="flex items-center gap-1.5 text-rose-gold">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span>Luksusowa pielęgnacja w Olkuszu</span>
        </span>
        <span className="hidden md:inline text-white/50">•</span>
        <span className="hidden md:inline">Zarezerwuj wizytę telefonicznie: 539 682 723</span>
      </div>

      {/* Modern Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-neutral-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Brand Name */}
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-3 group"
            id="brand-logo"
          >
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-rose-gold/30 group-hover:border-rose-gold transition-colors duration-300">
              <img 
                src="https://i.ibb.co/Mk0WbS77/217600116-656623518587611-407073999757407787-n.jpg" 
                alt="Kuźnia Fryzur Angela Logo" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-wider font-semibold leading-none text-neutral-950">
                Kuźnia Fryzur <span className="text-rose-gold">Angela</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-neutral-500 mt-1 font-sans">
                Angelika Banyś
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-widest font-semibold text-neutral-600">
            <button onClick={() => scrollToSection('o-nas')} className="hover:text-rose-gold transition-colors cursor-pointer">O nas</button>
            <button onClick={() => scrollToSection('oferta')} className="hover:text-rose-gold transition-colors cursor-pointer">Oferta</button>
            <button onClick={() => scrollToSection('galeria')} className="hover:text-rose-gold transition-colors cursor-pointer">Realizacje</button>
            <button onClick={() => scrollToSection('opinie')} className="hover:text-rose-gold transition-colors cursor-pointer">Opinie</button>
            <button onClick={() => scrollToSection('kontakt')} className="hover:text-rose-gold transition-colors cursor-pointer">Kontakt</button>
          </nav>

          {/* Direct CTA Reservation */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="tel:539682723" 
              className="text-xs font-mono font-medium text-neutral-800 hover:text-rose-gold transition-colors flex items-center gap-1.5"
            >
              <Phone className="h-3.5 w-3.5 text-rose-gold" />
              <span>539 682 723</span>
            </a>
            <button 
              onClick={() => handleOpenBooking()}
              className="px-5 py-2.5 rounded-full bg-neutral-950 hover:bg-neutral-900 text-white font-medium text-xs tracking-wider uppercase transition-colors shadow-sm cursor-pointer"
              id="cta-reserve"
            >
              Rezerwacja online
            </button>
          </div>

          {/* Mobile Hamburguer button */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-lg text-neutral-700 hover:bg-neutral-50 transition-colors cursor-pointer"
            id="mobile-menu-trigger"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile Sliding Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            />
            {/* Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-80 max-w-[90vw] bg-white p-6 shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-neutral-100">
                  <div className="flex items-center gap-2">
                    <img 
                      src="https://i.ibb.co/Mk0WbS77/217600116-656623518587611-407073999757407787-n.jpg" 
                      alt="Logo" 
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="font-serif text-sm tracking-wide font-bold">Kuźnia Fryzur Angela</span>
                  </div>
                  <button 
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 rounded-full hover:bg-neutral-100 cursor-pointer text-neutral-500"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="flex flex-col gap-5 text-sm font-semibold uppercase tracking-widest text-neutral-700 pt-8">
                  <button onClick={() => scrollToSection('o-nas')} className="text-left py-2 hover:text-rose-gold transition-colors cursor-pointer">O nas</button>
                  <button onClick={() => scrollToSection('oferta')} className="text-left py-2 hover:text-rose-gold transition-colors cursor-pointer">Oferta</button>
                  <button onClick={() => scrollToSection('galeria')} className="text-left py-2 hover:text-rose-gold transition-colors cursor-pointer">Realizacje</button>
                  <button onClick={() => scrollToSection('opinie')} className="text-left py-2 hover:text-rose-gold transition-colors cursor-pointer">Opinie</button>
                  <button onClick={() => scrollToSection('kontakt')} className="text-left py-2 hover:text-rose-gold transition-colors cursor-pointer">Kontakt</button>
                </nav>
              </div>

              <div className="pt-6 border-t border-neutral-100 space-y-4">
                <a 
                  href="tel:539682723" 
                  className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-neutral-200 text-sm font-mono font-bold text-neutral-800"
                >
                  <Phone className="h-4 w-4 text-rose-gold" />
                  <span>539 682 723</span>
                </a>
                <button 
                  onClick={() => { setMobileMenuOpen(false); handleOpenBooking(); }}
                  className="w-full py-3 rounded-xl bg-neutral-950 text-white text-xs font-bold uppercase tracking-wider text-center cursor-pointer"
                >
                  Zarezerwuj wizytę
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-rose-soft/20 to-white py-16 lg:py-24" id="hero-section">
        {/* Abstract subtle pink circle behind */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-rose-soft/30 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Copy & Taglines */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              
              {/* Dynamic open/closed hours banner */}
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-neutral-100 px-3 py-1.5 rounded-full shadow-sm text-[11px] font-medium text-neutral-700">
                <span className={`inline-block w-2 h-2 rounded-full ${salonStatus.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-gold'}`} />
                <span>{salonStatus.text}</span>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-rose-dark block">
                  Salon fryzjerski premium • Olkusz
                </span>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-neutral-950 tracking-tight leading-none">
                  Kuźnia Fryzur <br />
                  <span className="font-serif italic text-rose-gold relative">
                    Angela
                    <span className="absolute left-0 right-0 bottom-1 h-1 bg-rose-gold/10 -z-10" />
                  </span>
                </h1>
                <p className="text-lg md:text-xl font-serif text-neutral-700 italic tracking-wide max-w-2xl mx-auto lg:mx-0">
                  „Piękno zaczyna się od idealnie dobranej fryzury”
                </p>
              </div>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
                Ideą Kuźni Fryzur jest przede wszystkim indywidualne podejście do klienta, aby idealnie dopasować fryzurę do twarzy, urody i rodzaju włosów. Doświadcz luksusowego komfortu i zobacz różnicę.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => handleOpenBooking()}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-neutral-950 hover:bg-neutral-900 text-white font-medium text-xs tracking-widest uppercase transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  id="hero-booking-btn"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Umów wizytę</span>
                </button>
                <button
                  onClick={() => scrollToSection('oferta')}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border border-neutral-200 hover:border-neutral-800 text-neutral-800 hover:text-neutral-950 font-medium text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Sprawdź usługi</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>



            </div>

            {/* Right Column: Hero Image Frame */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[320px] sm:max-w-[380px] aspect-square rounded-full border-4 border-rose-light bg-neutral-50 shadow-2xl overflow-hidden p-3 group">
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <img 
                    src="https://i.ibb.co/Mk0WbS77/217600116-656623518587611-407073999757407787-n.jpg" 
                    alt="Salon Kuźnia Fryzur Angela" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4000ms]"
                  />
                  {/* Subtle luxurious overlay */}
                  <div className="absolute inset-0 bg-neutral-950/5 mix-blend-overlay" />
                </div>
              </div>

              {/* Float Card: Hours snippet */}
              <div className="absolute -bottom-2 -left-2 bg-white border border-neutral-100 rounded-2xl p-4 shadow-xl flex items-center gap-3 max-w-[200px]">
                <div className="p-2 bg-rose-soft text-rose-dark rounded-xl shrink-0">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-neutral-400 font-bold">Godziny</span>
                  <span className="block text-xs font-semibold text-neutral-800">Pon - Pt: 08:00 - 18:00</span>
                  <span className="block text-[10px] text-neutral-500">Sobota do 14:00</span>
                </div>
              </div>

              {/* Float Card: Phone shortcut */}
              <div className="absolute top-8 -right-4 bg-white border border-neutral-100 rounded-2xl p-4 shadow-xl flex items-center gap-3">
                <div className="p-2 bg-neutral-950 text-white rounded-xl shrink-0">
                  <Scissors className="h-4 w-4" />
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-neutral-400 font-bold">Zarezerwuj</span>
                  <a href="tel:539682723" className="block text-xs font-bold text-neutral-900 hover:text-rose-dark font-mono">
                    539 682 723
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORE VALUES / CREDENTIALS RIBBON */}
      <section className="border-y border-neutral-100 py-10 bg-neutral-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-neutral-200/60">
            
            <div className="flex items-center gap-4 px-4 py-4 md:py-0">
              <div className="p-3 bg-white rounded-xl text-rose-dark shadow-sm shrink-0">
                <Scissors className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                  Cięcie z charakterem
                </h4>
                <p className="text-[11px] text-neutral-500 mt-0.5">
                  Precyzyjny dobór formy do kształtu twarzy
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 px-4 pt-6 md:pt-0">
              <div className="p-3 bg-white rounded-xl text-rose-dark shadow-sm shrink-0">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                  Nowoczesna koloryzacja
                </h4>
                <p className="text-[11px] text-neutral-500 mt-0.5">
                  Wielotonowe techniki i nieskazitelny blask
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 px-4 pt-6 md:pt-0">
              <div className="p-3 bg-white rounded-xl text-rose-dark shadow-sm shrink-0">
                <Heart className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                  Głęboka rekonstrukcja
                </h4>
                <p className="text-[11px] text-neutral-500 mt-0.5">
                  Botox, sauna i zaawansowana pielęgnacja
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 px-4 pt-6 md:pt-0">
              <div className="p-3 bg-white rounded-xl text-rose-dark shadow-sm shrink-0">
                <Coffee className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                  Wyjątkowy komfort
                </h4>
                <p className="text-[11px] text-neutral-500 mt-0.5">
                  Pyszna kawa i odprężający masaż głowy
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* O NAS / ABOUT SALON SECTION */}
      <section id="o-nas" className="py-20 lg:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left side: Beautiful overlapping image frame */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-neutral-100 group">
                <img 
                  src="https://i.ibb.co/wrwRWSFn/622797875-1744349643148321-5472624390660184293-n.jpg" 
                  alt="Włosy wykonane w salonie Kuźnia Fryzur Angela" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3000ms]"
                />
                <div className="absolute inset-0 bg-neutral-950/10" />
                
                {/* Floating badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-xl border border-neutral-100">
                  <div className="flex items-center gap-1 text-rose-gold text-[10px] font-bold uppercase tracking-widest mb-0.5">
                    <Star className="h-3 w-3 fill-rose-gold" />
                    <span>Salon Rekomendowany</span>
                  </div>
                  <p className="text-xs font-semibold text-neutral-800">
                    Nacisk na zdrowy wzrost, nieskazitelne cięcie i luksusowy połysk.
                  </p>
                </div>
              </div>

              {/* Back background subtle outline box */}
              <div className="absolute -top-6 -left-6 w-full h-full border border-rose-gold/20 rounded-2xl -z-10" />
            </div>

            {/* Right side: Detailed narrative & core values list */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-rose-dark">
                  Odkryj Naszą Filozofię
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-neutral-950 tracking-tight leading-tight">
                  Z miłości do piękna,<br />
                  <span className="font-serif italic text-rose-gold">z dbałości o każdy detal</span>
                </h2>
                <div className="h-1 w-16 bg-rose-gold rounded-full" />
              </div>

              <div className="space-y-4 text-neutral-600 text-sm leading-relaxed font-light">
                <p>
                  Witaj w moim świecie! Jestem <strong className="font-semibold text-neutral-900">Angelika Banyś</strong>. Tworząc salon <strong className="font-semibold text-neutral-900">Kuźnia Fryzur Angela</strong>, pragnęłam powołać do życia miejsce wyjątkowe – azyl, w którym profesjonalizm łączy się z ciepłą, rodzinną atmosferą, a każda wizyta staje się odprężającym rytuałem piękna.
                </p>
                <blockquote className="border-l-2 border-rose-gold pl-4 italic text-neutral-800 font-serif my-4">
                  „Ideą Kuźni Fryzur jest przede wszystkim indywidualne podejście do klienta, aby idealnie dopasować fryzurę do twarzy i rodzaju włosów.”
                </blockquote>
                <p>
                  Uważam, że sekret udanej metamorfozy tkwi w dokładnym wysłuchaniu Twoich potrzeb. Podczas każdej wizyty wspólnie analizujemy strukturę włosów, styl życia oraz preferencje, by dobrać cięcie i kolor, które nie tylko olśnią przy wyjściu z salonu, ale będą proste w codziennej stylizacji w domu.
                </p>
              </div>

              {/* Dynamic Accordions/Grid representing values */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl border border-neutral-100 bg-neutral-50/50 hover:bg-neutral-50 transition-colors">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Check className="h-4 w-4 text-rose-gold" />
                    <span className="font-semibold text-xs uppercase tracking-wider text-neutral-900">
                      Indywidualne Podejście
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 leading-relaxed font-light">
                    Nigdy nie stosujemy szablonowych rozwiązań. Każde strzyżenie i receptura koloru są ściśle dopasowywane do Twoich rysów twarzy.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-neutral-100 bg-neutral-50/50 hover:bg-neutral-50 transition-colors">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Check className="h-4 w-4 text-rose-gold" />
                    <span className="font-semibold text-xs uppercase tracking-wider text-neutral-900">
                      Komfort i Relaks
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 leading-relaxed font-light">
                    Podczas gdy my dbamy o Twoją fryzurę, Ty możesz w pełni się odprężyć przy filiżance doskonałej kawy lub herbaty i aromatycznym masażu głowy.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-neutral-100 bg-neutral-50/50 hover:bg-neutral-50 transition-colors">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Check className="h-4 w-4 text-rose-gold" />
                    <span className="font-semibold text-xs uppercase tracking-wider text-neutral-900">
                      Wieloletnie Doświadczenie
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 leading-relaxed font-light">
                    Nieustannie poszerzamy kompetencje na prestiżowych szkoleniach, przynosząc najnowsze, bezpieczne i spektakularne trendy fryzjerskie do Olkusza.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-neutral-100 bg-neutral-50/50 hover:bg-neutral-50 transition-colors">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Check className="h-4 w-4 text-rose-gold" />
                    <span className="font-semibold text-xs uppercase tracking-wider text-neutral-900">
                      Bezpieczne Kosmetyki
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 leading-relaxed font-light">
                    Pracujemy wyłącznie na certyfikowanych, luksusowych kosmetykach pielęgnacyjnych, chroniących i odbudowujących strukturę włosa.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>



      {/* OFERTA / SERVICE CATALOG SECTION */}
      <section id="oferta" className="py-20 lg:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-dark block">
              Zatroszcz się o swoje włosy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-neutral-950 tracking-tight leading-tight">
              Oferowane Usługi
            </h2>
            <div className="h-1 w-12 bg-rose-gold mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-light">
              Każda usługa w salonie Kuźnia Fryzur opiera się na wcześniejszej indywidualnej analizie oraz doborze ekskluzywnych produktów pielęgnacyjnych, dopasowanych do Twojej urody.
            </p>
          </div>

          {/* Catalog Filter Buttons */}
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-12">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${activeCategory === 'all' ? 'bg-neutral-950 text-white shadow-md' : 'bg-neutral-50 text-neutral-600 hover:bg-neutral-100'}`}
            >
              Wszystkie
            </button>
            <button
              onClick={() => setActiveCategory('cut')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${activeCategory === 'cut' ? 'bg-neutral-950 text-white shadow-md' : 'bg-neutral-50 text-neutral-600 hover:bg-neutral-100'}`}
            >
              Strzyżenie
            </button>
            <button
              onClick={() => setActiveCategory('color')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${activeCategory === 'color' ? 'bg-neutral-950 text-white shadow-md' : 'bg-neutral-50 text-neutral-600 hover:bg-neutral-100'}`}
            >
              Koloryzacja
            </button>
            <button
              onClick={() => setActiveCategory('care')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${activeCategory === 'care' ? 'bg-neutral-950 text-white shadow-md' : 'bg-neutral-50 text-neutral-600 hover:bg-neutral-100'}`}
            >
              Pielęgnacja
            </button>
            <button
              onClick={() => setActiveCategory('styling')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${activeCategory === 'styling' ? 'bg-neutral-950 text-white shadow-md' : 'bg-neutral-50 text-neutral-600 hover:bg-neutral-100'}`}
            >
              Stylizacja
            </button>
          </div>

          {/* Catalog Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service) => (
                <motion.div
                  layout
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm hover:shadow-md hover:border-neutral-200 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-rose-dark bg-rose-soft/60 px-2.5 py-0.5 rounded-full">
                        {service.category === 'cut' && 'Strzyżenie'}
                        {service.category === 'color' && 'Koloryzacja'}
                        {service.category === 'care' && 'Pielęgnacja'}
                        {service.category === 'styling' && 'Stylizacja'}
                        {service.category === 'consultation' && 'Konsultacja'}
                      </span>
                      <span className="text-[11px] text-neutral-400 font-mono flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {service.duration}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg text-neutral-950 tracking-wide font-semibold group-hover:text-rose-dark transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-xs text-neutral-500 leading-relaxed font-light line-clamp-3">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-neutral-50 flex items-center justify-end">
                    <button
                      onClick={() => handleOpenBooking(service.id)}
                      className="px-5 py-2.5 rounded-lg bg-neutral-950 hover:bg-neutral-900 text-white font-medium text-xs tracking-wider uppercase transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Wybierz usługę</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Quick Notice Card */}
          <div className="mt-12 bg-neutral-50 border border-neutral-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 max-w-4xl mx-auto">
            <div className="p-3 bg-white text-rose-dark rounded-xl shrink-0">
              <Info className="h-5 w-5" />
            </div>
            <div className="text-center sm:text-left space-y-1">
              <h5 className="font-semibold text-xs uppercase tracking-wider text-neutral-900">Porada pielęgnacyjna</h5>
              <p className="text-xs text-neutral-500 leading-relaxed font-light">
                Do każdej koloryzacji premium rekomendujemy profesjonalny rytuał pielęgnacyjny Botox lub Saunę, by domknąć łuskę włosa i przedłużyć trwałość barwnika o dodatkowe 4-6 tygodni. Zapytaj o to Angelikę lub Kasię podczas wizyty.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* GALERIA REALIZACJI / PORTFOLIO */}
      <section id="galeria" className="py-20 lg:py-28 bg-neutral-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-dark block">
              Zadowolone Klientki
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-neutral-950 tracking-tight leading-tight">
              Galeria Naszych Realizacji
            </h2>
            <div className="h-1 w-12 bg-rose-gold mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-light">
              Wszystkie zdjęcia przedstawiają prawdziwe, autentyczne prace wykonane w salonie Kuźnia Fryzur Angela. Zobacz blask i trójwymiarowość, jakie nadajemy włosom.
            </p>
          </div>

          {/* Grid of gallery pictures */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GALLERY_ITEMS.map((item, index) => {
              return (
                <motion.div
                  layout
                  key={item.id}
                  onClick={() => setSelectedGalleryIndex(index)}
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-neutral-200 border border-neutral-100 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <img 
                    src={item.url} 
                    alt="Realizacja Kuźnia Fryzur Angela" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Elegant overlay appearing on hover */}
                  <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white">
                    <div className="p-3.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 scale-90 group-hover:scale-100 transition-all duration-300">
                      <Eye className="h-5 w-5 text-white" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Instagram prompt */}
          <div className="mt-12 text-center">
            <p className="text-xs text-neutral-500 mb-3">
              Śledź nasze najświeższe metamorfozy i codzienne kulisy na mediach społecznościowych!
            </p>
            <div className="flex justify-center gap-4">
              <a 
                href="https://www.facebook.com/kuzniaangela/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 bg-white border border-neutral-200 hover:border-neutral-900 rounded-lg text-xs font-semibold text-neutral-700 hover:text-neutral-950 transition-all"
              >
                <Facebook className="h-3.5 w-3.5 text-rose-gold" />
                <span>Facebook</span>
              </a>
              <a 
                href="https://www.instagram.com/kuzniafryzurangela" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 bg-white border border-neutral-200 hover:border-neutral-900 rounded-lg text-xs font-semibold text-neutral-700 hover:text-neutral-950 transition-all"
              >
                <Instagram className="h-3.5 w-3.5 text-rose-gold" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* LIGHTBOX FOR PORTFOLIO */}
      <GalleryLightbox 
        items={GALLERY_ITEMS}
        selectedIndex={selectedGalleryIndex}
        onClose={() => setSelectedGalleryIndex(null)}
        onSelectIndex={(idx) => setSelectedGalleryIndex(idx)}
      />

      {/* OPINIE KLIENTÓW / TESTIMONIALS */}
      <section id="opinie" className="py-20 lg:py-28 bg-white relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 rounded-full bg-rose-soft/40 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-dark block">
              Głos Naszych Klientek
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-neutral-950 tracking-tight leading-tight">
              Opinie, Które Nas Budują
            </h2>
            <div className="h-1 w-12 bg-rose-gold mx-auto rounded-full" />
          </div>

          {/* Testimonial slider layout */}
          <div className="relative bg-neutral-50 border border-neutral-150/40 rounded-3xl p-8 sm:p-12 shadow-sm min-h-[300px] flex flex-col justify-between">
            
            {/* Top icon and quotation styling */}
            <div className="flex justify-between items-start mb-6">
              <div className="flex gap-1 text-rose-gold">
                {[...Array(REVIEWS[activeReviewIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 fill-rose-gold text-rose-gold" />
                ))}
              </div>
              <span className="font-serif text-5xl text-rose-light select-none leading-none -mt-4">
                „
              </span>
            </div>

            {/* Testimonial Text */}
            <div className="flex-grow">
              <p className="font-serif text-base sm:text-lg text-neutral-800 leading-relaxed italic">
                {REVIEWS[activeReviewIndex].text}
              </p>
            </div>

            {/* Author details */}
            <div className="mt-8 pt-6 border-t border-neutral-200/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-light text-rose-dark flex items-center justify-center">
                  <Heart className="h-4 w-4 fill-rose-dark/20 text-rose-dark" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-neutral-800 block">
                    Zweryfikowana Klientka
                  </span>
                  <span className="text-[10px] text-neutral-400 block mt-0.5">
                    {REVIEWS[activeReviewIndex].date}
                  </span>
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevReview}
                  className="p-2.5 rounded-full border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-colors cursor-pointer"
                  aria-label="Poprzednia opinia"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={nextReview}
                  className="p-2.5 rounded-full border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-colors cursor-pointer"
                  aria-label="Następna opinia"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Trust Badge */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-8 text-neutral-400 text-xs">
            <span className="flex items-center gap-1">
              <Check className="h-4 w-4 text-emerald-600" />
              <span>Zweryfikowane recenzje z serwisu Facebook</span>
            </span>
          </div>

        </div>
      </section>

      {/* KONTAKT, MAPA & GODZINY OTWARCIA */}
      <section id="kontakt" className="py-20 lg:py-28 bg-neutral-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left side: Contact parameters */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-rose-dark block">
                  Czekamy Na Ciebie
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-neutral-950 tracking-tight leading-tight">
                  Skontaktuj Się z Nami
                </h2>
                <div className="h-1 w-12 bg-rose-gold rounded-full" />
                <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-light">
                  Salon znajduje się w dogodnej lokalizacji w Olkuszu przy Al. 1000-lecia. Skontaktuj się z nami telefonicznie, przez media społecznościowe lub odwiedź nas osobiście.
                </p>
              </div>

              {/* Action Contact Cards */}
              <div className="space-y-4">
                
                {/* Phone number */}
                <div className="bg-white border border-neutral-100 rounded-2xl p-5 flex items-start gap-4 shadow-sm group">
                  <div className="p-3 bg-neutral-950 text-white rounded-xl group-hover:bg-rose-dark transition-colors duration-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="space-y-1 flex-grow">
                    <span className="block text-[9px] uppercase tracking-wider text-neutral-400 font-bold">Telefon Rezerwacje</span>
                    <a href="tel:539682723" className="block text-base font-bold text-neutral-950 hover:text-rose-dark font-mono transition-colors">
                      539 682 723
                    </a>
                    <span className="block text-[10px] text-neutral-500 font-light">Najszybsza forma rezerwacji terminu</span>
                  </div>
                  <button
                    onClick={handleCopyPhoneNumber}
                    className="p-1.5 rounded-lg border border-neutral-100 text-neutral-400 hover:text-neutral-700 hover:bg-neutral-50 cursor-pointer self-center"
                    title="Skopiuj numer"
                  >
                    {copiedPhone ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>

                {/* Address */}
                <div className="bg-white border border-neutral-100 rounded-2xl p-5 flex items-start gap-4 shadow-sm group">
                  <div className="p-3 bg-neutral-950 text-white rounded-xl group-hover:bg-rose-dark transition-colors duration-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[9px] uppercase tracking-wider text-neutral-400 font-bold">Adres Salonu</span>
                    <strong className="block text-sm text-neutral-950">
                      Al. 1000-lecia 2B/7A
                    </strong>
                    <span className="block text-xs text-neutral-500">
                      32-300 Olkusz (woj. małopolskie)
                    </span>
                  </div>
                </div>

                {/* Social media connections */}
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://www.facebook.com/kuzniaangela/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white border border-neutral-100 rounded-2xl p-4 flex items-center gap-3 hover:border-rose-gold transition-colors shadow-sm"
                  >
                    <div className="p-2 bg-[#1877F2]/10 text-[#1877F2] rounded-lg">
                      <Facebook className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase font-bold text-neutral-400">Facebook</span>
                      <span className="block text-[11px] font-semibold text-neutral-800">kuzniaangela</span>
                    </div>
                  </a>

                  <a
                    href="https://www.instagram.com/kuzniafryzurangela"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white border border-neutral-100 rounded-2xl p-4 flex items-center gap-3 hover:border-rose-gold transition-colors shadow-sm"
                  >
                    <div className="p-2 bg-[#E1306C]/10 text-[#E1306C] rounded-lg">
                      <Instagram className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase font-bold text-neutral-400">Instagram</span>
                      <span className="block text-[11px] font-semibold text-neutral-800">kuzniaangela</span>
                    </div>
                  </a>
                </div>

              </div>

            </div>

            {/* Right side: Opening Hours Table & Interactive Map */}
            <div className="lg:col-span-7 bg-white border border-neutral-150/40 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              
              {/* Working hours table */}
              <div>
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-neutral-100">
                  <Clock className="h-4 w-4 text-rose-gold" />
                  <h3 className="font-serif text-lg text-neutral-900 tracking-wide font-semibold">
                    Godziny Otwarcia
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {OPENING_HOURS.map((oh) => {
                    // Check if current day to style bold
                    const today = new Date().getDay();
                    const isToday = oh.dayIndex === today;
                    return (
                      <div 
                        key={oh.day} 
                        className={`flex items-center justify-between py-1.5 text-xs transition-colors ${isToday ? 'bg-rose-soft/50 px-3 py-2 rounded-lg font-bold border border-rose-light/40 text-neutral-950' : 'text-neutral-600 border-b border-neutral-50'}`}
                      >
                        <span className="flex items-center gap-1.5">
                          {oh.day}
                          {isToday && <span className="text-[9px] bg-rose-gold text-white font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">Dziś</span>}
                        </span>
                        <span className="font-mono font-medium">{oh.hours}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Map container */}
              <div>
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-neutral-100">
                  <MapPin className="h-4 w-4 text-rose-gold" />
                  <h3 className="font-serif text-lg text-neutral-900 tracking-wide font-semibold">
                    Lokalizacja na mapie
                  </h3>
                </div>

                <div className="rounded-2xl overflow-hidden border border-neutral-200 h-64 bg-neutral-100 shadow-inner relative">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2550.2136105899717!2d19.57575851259041!3d50.26927000027338" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Kuźnia Fryzur Angela na mapie Google"
                  />
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* LUXURY BEAUTY ADVERTISEMENT CTA BANNER */}
      <section className="bg-neutral-950 py-16 text-center text-white relative overflow-hidden">
        {/* Subtle circles */}
        <div className="absolute top-0 left-1/4 w-[300px] h-[300px] rounded-full bg-rose-gold/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-rose-gold/5 blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto px-4 relative z-10 space-y-6">
          <div className="flex items-center justify-center gap-2 text-rose-gold text-xs uppercase tracking-widest font-semibold">
            <Sparkles className="h-4 w-4 animate-spin-slow" />
            <span>Chwila dla Twojego piękna</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl tracking-wide max-w-2xl mx-auto leading-tight">
            Podaruj swoim włosom luksus, na który zasługują
          </h2>
          
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-lg mx-auto font-light">
            Zarezerwuj wizytę już dziś i poczuj wyjątkową atmosferę salonu, w którym Twoje włosy stają się prawdziwym arcydziełem.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => handleOpenBooking()}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-neutral-950 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow-md"
            >
              Rezerwuj termin wizyty
            </button>
            <a
              href="tel:539682723"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-neutral-900 border border-neutral-800 hover:border-neutral-600 text-white text-xs font-mono font-bold tracking-widest transition-all flex items-center justify-center gap-1.5"
            >
              <Phone className="h-3.5 w-3.5 text-rose-gold" />
              <span>539 682 723</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-neutral-100 py-12 text-neutral-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-neutral-100">
            
            <div className="flex items-center gap-3">
              <img 
                src="https://i.ibb.co/Mk0WbS77/217600116-656623518587611-407073999757407787-n.jpg" 
                alt="Logo" 
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-rose-gold/20"
              />
              <div>
                <span className="block font-serif text-sm font-semibold text-neutral-950 tracking-wider">
                  Kuźnia Fryzur Angela
                </span>
                <span className="block text-[10px] text-neutral-400 mt-0.5">
                  Angelika Banyś • Salon Fryzjerski Olkusz
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
              <button onClick={() => scrollToSection('o-nas')} className="hover:text-rose-gold transition-colors cursor-pointer">O nas</button>
              <button onClick={() => scrollToSection('oferta')} className="hover:text-rose-gold transition-colors cursor-pointer">Oferta</button>
              <button onClick={() => scrollToSection('galeria')} className="hover:text-rose-gold transition-colors cursor-pointer">Realizacje</button>
              <button onClick={() => scrollToSection('opinie')} className="hover:text-rose-gold transition-colors cursor-pointer">Opinie</button>
              <button onClick={() => scrollToSection('kontakt')} className="hover:text-rose-gold transition-colors cursor-pointer">Kontakt</button>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-neutral-400">
            <p>
              &copy; {new Date().getFullYear()} Kuźnia Fryzur Angela – Angelika Banyś. Wszelkie prawa zastrzeżone.
            </p>
            <div className="flex items-center gap-4 text-[10px]">
              <span className="flex items-center gap-1">
                <Shield className="h-3 w-3" />
                <span>Bezpieczna witryna premium</span>
              </span>
              <span>•</span>
              <span>Realizacja: Olkusz Beauty</span>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING ACTION TRIGGER */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-2">
        <a
          href="tel:539682723"
          className="p-4 rounded-full bg-rose-gold text-white shadow-xl hover:bg-rose-dark hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
          title="Zadzwoń do nas"
        >
          <Phone className="h-5 w-5 animate-pulse" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">
            Zadzwoń: 539 682 723
          </span>
        </a>
      </div>

      {/* BOOKING FLOW MODAL */}
      <BookingModal 
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedServiceId={selectedServiceId}
      />

    </div>
  );
}
