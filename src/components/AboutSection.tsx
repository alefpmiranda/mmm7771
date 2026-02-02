import { Trophy, Users, Coins } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const AboutSection = () => {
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
      id="about"
      ref={sectionRef}
      className="relative py-32 overflow-hidden max-md:py-24"
    >
      <div className="absolute inset-0 bg-black/40 max-md:bg-black/35"></div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZhY2MxNSIgc3Ryb2tlLXdpZHRoPSIwLjUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 max-md:max-w-[92%]">
        <div className={`text-center mb-16 scroll-reveal ${isVisible ? 'revealed' : ''} max-md:mb-12`}>
          <h2 className="text-5xl md:text-6xl font-black mb-6 glow-gold max-md:text-[2rem] max-md:leading-tight max-md:mb-5">
            {t('about.title')} <span className="text-gold">{t('about.titleHighlight')}</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8 max-md:mb-6"></div>
        </div>

        <div className={`max-w-4xl mx-auto mb-16 scroll-reveal ${isVisible ? 'revealed' : ''} max-md:mb-12 max-md:max-w-[560px]`} style={{ transitionDelay: '0.2s' }}>
          <div className="metallic-bg p-8 md:p-12 rounded-2xl border border-yellow-500/30 shadow-2xl shadow-yellow-500/20 max-md:p-6 max-md:shadow-lg max-md:shadow-yellow-500/10">
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed text-center font-light max-md:text-lg max-md:leading-[1.5]">
              {t('about.subtitle')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto max-md:gap-5 max-md:max-w-[560px]">
          <div className={`scroll-reveal ${isVisible ? 'revealed' : ''}`} style={{ transitionDelay: '0.3s' }}>
            <div className="metallic-bg p-8 rounded-xl border border-yellow-500/30 hover:border-yellow-500/60 transition-all duration-300 transform hover:scale-105 h-full max-md:p-6 max-md:shadow-lg max-md:shadow-yellow-500/10 max-md:border-yellow-500/20">
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 w-16 h-16 rounded-lg flex items-center justify-center mb-6 animate-float max-md:w-12 max-md:h-12 max-md:mb-4">
                <Trophy size={32} className="text-black max-md:w-6 max-md:h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gold max-md:text-xl max-md:mb-3">{t('about.card1Title')}</h3>
              <p className="text-gray-300 leading-relaxed max-md:text-sm max-md:leading-[1.5]">
                {t('about.card1Description')}
              </p>
            </div>
          </div>

          <div className={`scroll-reveal ${isVisible ? 'revealed' : ''}`} style={{ transitionDelay: '0.4s' }}>
            <div className="metallic-bg p-8 rounded-xl border border-yellow-500/30 hover:border-yellow-500/60 transition-all duration-300 transform hover:scale-105 h-full max-md:p-6 max-md:shadow-lg max-md:shadow-yellow-500/10 max-md:border-yellow-500/20">
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 w-16 h-16 rounded-lg flex items-center justify-center mb-6 animate-float max-md:w-12 max-md:h-12 max-md:mb-4" style={{ animationDelay: '1s' }}>
                <Coins size={32} className="text-black max-md:w-6 max-md:h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gold max-md:text-xl max-md:mb-3">{t('about.card2Title')}</h3>
              <p className="text-gray-300 leading-relaxed max-md:text-sm max-md:leading-[1.5]">{t('about.card2Description')}</p>
            </div>
          </div>

          <div className={`scroll-reveal ${isVisible ? 'revealed' : ''}`} style={{ transitionDelay: '0.5s' }}>
            <div className="metallic-bg p-8 rounded-xl border border-yellow-500/30 hover:border-yellow-500/60 transition-all duration-300 transform hover:scale-105 h-full max-md:p-6 max-md:shadow-lg max-md:shadow-yellow-500/10 max-md:border-yellow-500/20">
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 w-16 h-16 rounded-lg flex items-center justify-center mb-6 animate-float max-md:w-12 max-md:h-12 max-md:mb-4" style={{ animationDelay: '2s' }}>
                <Users size={32} className="text-black max-md:w-6 max-md:h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gold max-md:text-xl max-md:mb-3">{t('about.card3Title')}</h3>
              <p className="text-gray-300 leading-relaxed max-md:text-sm max-md:leading-[1.5]">
                {t('about.card3Description')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
