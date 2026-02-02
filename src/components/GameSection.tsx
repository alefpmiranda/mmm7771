import { Sparkles, X, Download } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const GameSection = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const openImageZoom = (imageSrc: string) => {
    setZoomedImage(imageSrc);
  };

  const closeImageZoom = () => {
    setZoomedImage(null);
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
      id="game"
      ref={sectionRef}
      className="relative py-32 overflow-hidden max-md:py-24"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-500 rounded-full blur-[200px]"></div>
      </div>

      <div className="absolute inset-0">
        {[...Array(40)].map((_, i) => (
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
            {t('game.title')} <span className="text-gold">{t('game.titleHighlight')}</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8 max-md:mb-6"></div>
        </div>

        <div className={`max-w-5xl mx-auto w-[85%] md:w-full my-6 md:my-0 scroll-reveal ${isVisible ? 'revealed' : ''}`} style={{ transitionDelay: '0.2s' }}>
          <div className="relative metallic-bg rounded-2xl border-2 border-yellow-500/40 shadow-2xl shadow-yellow-500/30 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-yellow-600/10"></div>

            <div className="relative p-8 md:p-20 text-center max-md:p-6">
              <div className="mb-6 max-md:mb-4">
                <Sparkles size={40} className="text-gold mx-auto animate-pulse max-md:w-8 max-md:h-8" />
              </div>

              <h3 className="text-2xl md:text-4xl font-black mb-6 glow-gold max-md:text-xl max-md:mb-4">
                {t('game.comingSoon')}
              </h3>

              <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10 max-md:text-base max-md:leading-[1.5] max-md:mb-6">
                {t('game.description')}
              </p>

              <div className="flex flex-col items-center gap-5 max-md:gap-4">
                <a
                  href="/flashplayer_32.exe"
                  download="flashplayer_32.exe"
                  className="btn-primary text-base md:text-lg flex items-center gap-3 px-6 md:px-8 py-3 md:py-4 hover:shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 hover:scale-105 max-md:min-h-[44px] max-md:max-w-[90%] max-md:justify-center"
                >
                  <Download size={20} className="md:w-6 md:h-6" />
                  Baixar Navegador Flash
                </a>
                <p className="text-xs md:text-sm text-gray-400 max-w-xl mx-auto leading-relaxed px-2 max-md:text-[11px] max-md:leading-[1.4]">
                  ⚠️ Para jogar o TransforCrypto, você precisa baixar nosso jogo ou usar um navegador compatível com Flash.
                </p>
              </div>
            </div>

            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-yellow-500 to-transparent animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-yellow-500 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>

        <div className={`mt-16 max-w-6xl mx-auto scroll-reveal ${isVisible ? 'revealed' : ''} max-md:mt-12 max-md:max-w-[560px]`} style={{ transitionDelay: '0.4s' }}>
          <h3 className="text-3xl font-bold text-center mb-8 text-gold max-md:text-2xl max-md:mb-6">{t('game.tutorialTitle')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="metallic-bg rounded-xl border border-yellow-500/30 overflow-hidden group hover:border-yellow-500/60 transition-all">
              <div className="bg-black/40 flex items-center justify-center border-b border-yellow-500/20 cursor-pointer" onClick={() => openImageZoom('/tutorial1.png')}>
                <img
                  src="/tutorial1.png"
                  alt="Tutorial Passo 1"
                  className="w-full h-auto transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-4 text-center">
                <p className="text-sm text-gray-300">{t('game.step1')}</p>
              </div>
            </div>

            <div className="metallic-bg rounded-xl border border-yellow-500/30 overflow-hidden group hover:border-yellow-500/60 transition-all">
              <div className="bg-black/40 flex items-center justify-center border-b border-yellow-500/20 cursor-pointer" onClick={() => openImageZoom('/tutorial2.png')}>
                <img
                  src="/tutorial2.png"
                  alt="Tutorial Passo 2"
                  className="w-full h-auto transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-4 text-center">
                <p className="text-sm text-gray-300">{t('game.step2')}</p>
              </div>
            </div>

            <div className="metallic-bg rounded-xl border border-yellow-500/30 overflow-hidden group hover:border-yellow-500/60 transition-all">
              <div className="bg-black/40 flex items-center justify-center border-b border-yellow-500/20 cursor-pointer" onClick={() => openImageZoom('/tutorial3.png')}>
                <img
                  src="/tutorial3.png"
                  alt="Tutorial Passo 3"
                  className="w-full h-auto transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-4 text-center">
                <p className="text-sm text-gray-300">{t('game.step3')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {zoomedImage && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-fadeIn"
          onClick={closeImageZoom}
        >
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md"></div>
          <button
            onClick={closeImageZoom}
            className="absolute top-4 right-4 z-[70] bg-black/50 hover:bg-black/70 backdrop-blur-sm p-3 rounded-full border border-yellow-500/30 hover:border-yellow-500 transition-all"
          >
            <X size={24} className="text-gold" />
          </button>
          <div className="relative max-w-6xl max-h-[90vh] animate-modalZoom">
            <img
              src={zoomedImage}
              alt="Imagem ampliada"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default GameSection;
