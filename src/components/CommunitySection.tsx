import { MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const CommunitySection = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const screenshots = [
    { id: 1, src: '/Conectar Carteira.png', alt: 'Conectar Carteira' },
    { id: 2, src: '/Perfil.png', alt: 'Perfil' },
    { id: 3, src: '/Tela inicial.png', alt: 'Tela Inicial' },
    { id: 5, src: '/racing1.png', alt: 'Racing 1' },
    { id: 6, src: '/racing2.png', alt: 'Racing 2' },
    { id: 7, src: '/racing3.png', alt: 'Racing 3' },
    { id: 8, src: '/racing4.png', alt: 'Racing 4' },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % screenshots.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      id="community"
      ref={sectionRef}
      className="relative py-32 overflow-hidden max-md:py-24"
    >
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-[200px] opacity-20"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-600 rounded-full blur-[200px] opacity-20"></div>
      </div>

      <div className="absolute inset-0">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${8 + Math.random() * 6}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 max-md:max-w-[92%]">
        <div className={`text-center mb-16 scroll-reveal ${isVisible ? 'revealed' : ''} max-md:mb-12`}>
          <h2 className="text-5xl md:text-6xl font-black mb-6 glow-gold max-md:text-[2rem] max-md:leading-tight max-md:mb-5">
            {t('community.title')} <span className="text-gold">{t('community.titleHighlight')}</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8 max-md:mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto max-md:text-base max-md:leading-[1.5] max-md:max-w-[560px]">
            {t('community.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16 max-md:gap-5 max-md:mb-12 max-md:max-w-[560px]">
          <div className={`scroll-reveal ${isVisible ? 'revealed' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <a
              href="https://t.me/+gR1cZ7E2OAYzYjQx"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="metallic-bg p-10 rounded-xl border border-yellow-500/30 hover:border-yellow-500 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/30 max-md:p-6 max-md:shadow-lg max-md:shadow-yellow-500/10 max-md:border-yellow-500/20">
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:animate-bounce max-md:w-14 max-md:h-14 max-md:mb-4">
                  <MessageCircle size={40} className="text-black max-md:w-7 max-md:h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gold text-center max-md:text-xl max-md:mb-2">Telegram</h3>
                <p className="text-gray-300 text-center mb-4 max-md:text-sm max-md:leading-[1.5] max-md:mb-3">
                  {t('community.telegramDesc')}
                </p>
                <div className="text-center">
                  <span className="inline-block px-4 py-2 bg-yellow-500/10 text-gold rounded-lg text-sm font-semibold">
                    {t('community.telegramButton')}
                  </span>
                </div>
              </div>
            </a>
          </div>

          <div className={`scroll-reveal ${isVisible ? 'revealed' : ''}`} style={{ transitionDelay: '0.3s' }}>
            <a
              href="https://x.com/transforcrypto"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="metallic-bg p-10 rounded-xl border border-yellow-500/30 hover:border-yellow-500 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/30 max-md:p-6 max-md:shadow-lg max-md:shadow-yellow-500/10 max-md:border-yellow-500/20">
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:animate-bounce max-md:w-14 max-md:h-14 max-md:mb-4">
                  <svg className="w-10 h-10 text-black max-md:w-7 max-md:h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gold text-center max-md:text-xl max-md:mb-2">X (Twitter)</h3>
                <p className="text-gray-300 text-center mb-4 max-md:text-sm max-md:leading-[1.5] max-md:mb-3">
                  {t('community.twitterDesc')}
                </p>
                <div className="text-center">
                  <span className="inline-block px-4 py-2 bg-yellow-500/10 text-gold rounded-lg text-sm font-semibold">
                    {t('community.twitterButton')}
                  </span>
                </div>
              </div>
            </a>
          </div>

          <div className={`scroll-reveal ${isVisible ? 'revealed' : ''}`} style={{ transitionDelay: '0.4s' }}>
            <a
              href="https://www.instagram.com/transforcryptobr/"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="metallic-bg p-10 rounded-xl border border-yellow-500/30 hover:border-yellow-500 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/30 max-md:p-6 max-md:shadow-lg max-md:shadow-yellow-500/10 max-md:border-yellow-500/20">
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:animate-bounce max-md:w-14 max-md:h-14 max-md:mb-4">
                  <svg className="w-10 h-10 text-black max-md:w-7 max-md:h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gold text-center max-md:text-xl max-md:mb-2">Instagram</h3>
                <p className="text-gray-300 text-center mb-4 max-md:text-sm max-md:leading-[1.5] max-md:mb-3">
                  {t('community.instagramDesc')}
                </p>
                <div className="text-center">
                  <span className="inline-block px-4 py-2 bg-yellow-500/10 text-gold rounded-lg text-sm font-semibold">
                    {t('community.instagramButton')}
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>

        <div className={`max-w-5xl mx-auto scroll-reveal ${isVisible ? 'revealed' : ''} max-md:max-w-[560px]`} style={{ transitionDelay: '0.5s' }}>
          <h3 className="text-3xl font-bold text-center mb-8 text-gold max-md:text-2xl max-md:mb-6">SCREENSHOTS</h3>
          <div className="relative">
            <div className="relative flex items-center justify-center min-h-[400px]">
              <img
                src={screenshots[currentSlide].src}
                alt={screenshots[currentSlide].alt}
                className="max-w-full max-h-[600px] w-auto h-auto object-contain rounded-[10px] shadow-lg shadow-black/20"
              />
            </div>

            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 backdrop-blur-sm p-3 rounded-full border border-yellow-500/30 hover:border-yellow-500 transition-all z-10"
            >
              <ChevronLeft size={24} className="text-gold" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 backdrop-blur-sm p-3 rounded-full border border-yellow-500/30 hover:border-yellow-500 transition-all z-10"
            >
              <ChevronRight size={24} className="text-gold" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {screenshots.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide ? 'bg-gold w-8' : 'bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
