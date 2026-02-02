import { useLanguage } from '../contexts/LanguageContext';

const HeroSection = () => {
  const { t } = useLanguage();
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-black/50 md:bg-black/50 max-md:bg-black/35"></div>

      <div className="absolute inset-0 opacity-20 max-md:opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-[150px] max-md:blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-600 rounded-full blur-[150px] max-md:blur-[100px]"></div>
      </div>

      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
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

      <div className="relative z-10 container mx-auto px-4 text-center max-md:max-w-[92%] max-md:mx-auto">
        <div className="mb-8 animate-float max-md:mb-6">
          <div className="text-9xl animate-glow max-md:text-7xl">🧀</div>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 glow-gold-strong max-md:text-[2.5rem] max-md:leading-tight max-md:mb-5">
          {t('hero.title')}
          <br />
          <span className="text-gold">{t('hero.subtitle')}</span>
        </h1>

        <p className="text-xl md:text-2xl text-white mb-12 max-w-3xl mx-auto font-light drop-shadow-lg max-md:text-lg max-md:mb-8 max-md:leading-relaxed">
          {t('hero.description')}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-md:gap-4">
          <button
            onClick={() => scrollToSection('game')}
            className="btn-primary text-lg max-md:text-base max-md:px-6 max-md:py-3 max-md:min-h-[44px] max-md:max-w-[90%]"
          >
            {t('hero.playNow')}
          </button>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto max-md:mt-10 max-md:gap-5 max-md:max-w-[560px]">
          <div className="metallic-bg p-6 rounded-lg border border-yellow-500/30 hover:border-yellow-500/60 transition-all bg-black/60 backdrop-blur-sm max-md:p-5">
            <div className="text-4xl font-bold text-gold mb-2 max-md:text-3xl">10M</div>
            <div className="text-gray-300 max-md:text-sm">{t('token.supplyLabel')}</div>
          </div>
          <div className="metallic-bg p-6 rounded-lg border border-yellow-500/30 hover:border-yellow-500/60 transition-all bg-black/60 backdrop-blur-sm max-md:p-5">
            <div className="text-4xl font-bold text-gold mb-2 max-md:text-3xl">1:1</div>
            <div className="text-gray-300 max-md:text-sm">{t('hero.title') === 'TRANSFORCRYPTO' ? 'Queijo = Token' : 'Cheese = Token'}</div>
          </div>
          <div className="metallic-bg p-6 rounded-lg border border-yellow-500/30 hover:border-yellow-500/60 transition-all bg-black/60 backdrop-blur-sm max-md:p-5">
            <div className="text-4xl font-bold text-gold mb-2 max-md:text-3xl">NFT</div>
            <div className="text-gray-300 max-md:text-sm">Blockchain Game</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gold rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gold rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
