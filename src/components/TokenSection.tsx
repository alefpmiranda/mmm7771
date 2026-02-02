import { DollarSign, TrendingUp, Shield } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const TokenSection = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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
      id="token"
      ref={sectionRef}
      className="relative py-32 overflow-hidden max-md:py-24"
    >
      <div className="absolute inset-0 bg-black/50 max-md:bg-black/35"></div>

      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: '60px',
              height: '60px',
              opacity: 0.15,
              animation: `coinFall ${5 + Math.random() * 5}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            <div className="text-4xl animate-spin" style={{ animationDuration: '3s' }}>
              🧀
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes coinFall {
          0% {
            transform: translateY(-100px) rotate(0deg);
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
          }
        }
      `}</style>

      <div className="relative z-10 container mx-auto px-4 max-md:max-w-[92%]">
        <div className={`text-center mb-16 scroll-reveal ${isVisible ? 'revealed' : ''} max-md:mb-12`}>
          <h2 className="text-5xl md:text-6xl font-black mb-6 glow-gold max-md:text-[2rem] max-md:leading-tight max-md:mb-5">
            {t('token.title')} <span className="text-gold">{t('token.titleHighlight')}</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8 max-md:mb-6"></div>
          <p className="text-2xl text-gray-300 max-w-3xl mx-auto font-light max-md:text-lg max-md:leading-[1.5] max-md:max-w-[560px]">
            {t('token.subtitle')}
          </p>
        </div>

        <div className={`max-w-4xl mx-auto mb-16 scroll-reveal ${isVisible ? 'revealed' : ''} max-md:mb-12 max-md:max-w-[560px]`} style={{ transitionDelay: '0.2s' }}>
          <div className="metallic-bg p-8 md:p-12 rounded-2xl border border-yellow-500/30 shadow-2xl shadow-yellow-500/20 max-md:p-6 max-md:shadow-lg max-md:shadow-yellow-500/10">
            <p className="text-xl text-gray-200 leading-relaxed text-center max-md:text-base max-md:leading-[1.5]">
              <span className="text-gold font-semibold">CHEESE</span> {t('token.description')}{' '}
              <span className="text-gold font-semibold">1 CHEESE</span>. {t('token.descriptionContinue')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16 max-md:gap-5 max-md:mb-12 max-md:max-w-[560px]">
          <div className={`scroll-reveal ${isVisible ? 'revealed' : ''}`} style={{ transitionDelay: '0.3s' }}>
            <div className="metallic-bg p-8 rounded-xl border border-yellow-500/30 hover:border-yellow-500/60 transition-all duration-300 h-full max-md:p-6 max-md:shadow-lg max-md:shadow-yellow-500/10 max-md:border-yellow-500/20">
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 w-16 h-16 rounded-lg flex items-center justify-center mb-6 max-md:w-12 max-md:h-12 max-md:mb-4">
                <DollarSign size={32} className="text-black max-md:w-6 max-md:h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-gold max-md:text-xl max-md:mb-2">{t('token.supplyTitle')}</h3>
              <p className="text-4xl font-black text-white mb-2 max-md:text-3xl">{t('token.supplyValue')}</p>
              <p className="text-gray-400 max-md:text-sm">{t('token.supplyLabel')}</p>
            </div>
          </div>

          <div className={`scroll-reveal ${isVisible ? 'revealed' : ''}`} style={{ transitionDelay: '0.4s' }}>
            <div className="metallic-bg p-8 rounded-xl border border-yellow-500/30 hover:border-yellow-500/60 transition-all duration-300 h-full max-md:p-6 max-md:shadow-lg max-md:shadow-yellow-500/10 max-md:border-yellow-500/20">
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 w-16 h-16 rounded-lg flex items-center justify-center mb-6 max-md:w-12 max-md:h-12 max-md:mb-4">
                <TrendingUp size={32} className="text-black max-md:w-6 max-md:h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-gold max-md:text-xl max-md:mb-2">{t('token.networkTitle')}</h3>
              <p className="text-4xl font-black text-white mb-2 max-md:text-3xl">{t('token.networkValue')}</p>
              <p className="text-gray-400 max-md:text-sm">{t('token.networkLabel')}</p>
            </div>
          </div>

          <div className={`scroll-reveal ${isVisible ? 'revealed' : ''}`} style={{ transitionDelay: '0.5s' }}>
            <div className="metallic-bg p-8 rounded-xl border border-yellow-500/30 hover:border-yellow-500/60 transition-all duration-300 h-full max-md:p-6 max-md:shadow-lg max-md:shadow-yellow-500/10 max-md:border-yellow-500/20">
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 w-16 h-16 rounded-lg flex items-center justify-center mb-6 max-md:w-12 max-md:h-12 max-md:mb-4">
                <Shield size={32} className="text-black max-md:w-6 max-md:h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-gold max-md:text-xl max-md:mb-2">{t('token.distributionTitle')}</h3>
              <p className="text-4xl font-black text-white mb-2 max-md:text-3xl">{t('token.distributionValue')}</p>
              <p className="text-gray-400 max-md:text-sm">{t('token.distributionLabel')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TokenSection;
