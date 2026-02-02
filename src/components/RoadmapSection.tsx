import { CheckCircle2, Circle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const RoadmapSection = () => {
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

  const roadmapItems = [
    {
      phase: t('roadmap.phase1'),
      title: t('roadmap.phase1Title'),
      status: 'completed',
      items: [
        t('roadmap.phase1Item1'),
        t('roadmap.phase1Item2'),
        t('roadmap.phase1Item3'),
        t('roadmap.phase1Item4'),
      ],
    },
    {
      phase: t('roadmap.phase2'),
      title: t('roadmap.phase2Title'),
      status: 'in-progress',
      items: [
        t('roadmap.phase2Item1'),
        t('roadmap.phase2Item2'),
        t('roadmap.phase2Item3'),
        t('roadmap.phase2Item4'),
        t('roadmap.phase2Item5'),
      ],
    },
    {
      phase: t('roadmap.phase3'),
      title: t('roadmap.phase3Title'),
      status: 'upcoming',
      items: [
        t('roadmap.phase3Item1'),
        t('roadmap.phase3Item2'),
        t('roadmap.phase3Item3'),
        t('roadmap.phase3Item4'),
        t('roadmap.phase3Item5'),
      ],
    },
    {
      phase: t('roadmap.phase4'),
      title: t('roadmap.phase4Title'),
      status: 'upcoming',
      items: [
        t('roadmap.phase4Item1'),
        t('roadmap.phase4Item2'),
        t('roadmap.phase4Item3'),
        t('roadmap.phase4Item4'),
        t('roadmap.phase4Item5'),
      ],
    },
  ];

  return (
    <section
      id="roadmap"
      ref={sectionRef}
      className="relative py-32 overflow-hidden max-md:py-24"
    >
      <div className="absolute inset-0 bg-black/50 max-md:bg-black/35"></div>

      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, #facc15 1px, transparent 1px),
                           linear-gradient(to bottom, #facc15 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 max-md:max-w-[92%]">
        <div className={`text-center mb-20 scroll-reveal ${isVisible ? 'revealed' : ''} max-md:mb-12`}>
          <h2 className="text-5xl md:text-6xl font-black mb-6 glow-gold max-md:text-[2rem] max-md:leading-tight max-md:mb-5">
            <span className="text-gold">{t('roadmap.title')}</span>
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8 max-md:mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto max-md:text-base max-md:leading-[1.5] max-md:max-w-[560px]">
            {t('roadmap.subtitle')}
          </p>
        </div>

        <div className="max-w-6xl mx-auto max-md:max-w-[560px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-md:gap-5">
            {roadmapItems.map((item, index) => (
              <div
                key={index}
                className={`scroll-reveal ${isVisible ? 'revealed' : ''}`}
                style={{ transitionDelay: `${0.2 + index * 0.1}s` }}
              >
                <div
                  className={`metallic-bg p-8 rounded-xl border-2 transition-all duration-300 h-full max-md:p-6 ${
                    item.status === 'completed'
                      ? 'border-yellow-500/50 bg-yellow-500/5'
                      : item.status === 'in-progress'
                      ? 'border-yellow-500 bg-yellow-500/10 shadow-lg shadow-yellow-500/20'
                      : 'border-yellow-500/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6 max-md:mb-4">
                    <div>
                      <div className="text-sm text-gold font-semibold mb-1 max-md:text-xs">{item.phase}</div>
                      <h3 className="text-2xl font-bold text-white max-md:text-xl">{item.title}</h3>
                    </div>
                    {item.status === 'completed' ? (
                      <CheckCircle2 size={32} className="text-gold" />
                    ) : item.status === 'in-progress' ? (
                      <Circle size={32} className="text-gold animate-pulse" />
                    ) : (
                      <Circle size={32} className="text-gray-600" />
                    )}
                  </div>

                  <ul className="space-y-3 max-md:space-y-2">
                    {item.items.map((subItem, subIndex) => (
                      <li key={subIndex} className="flex items-start gap-3 max-md:gap-2">
                        <div
                          className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 max-md:mt-0.5 ${
                            item.status === 'completed' || item.status === 'in-progress'
                              ? 'bg-gold'
                              : 'bg-gray-600'
                          }`}
                        ></div>
                        <span
                          className={`max-md:text-sm max-md:leading-[1.4] ${
                            item.status === 'completed' || item.status === 'in-progress'
                              ? 'text-gray-200'
                              : 'text-gray-500'
                          }`}
                        >
                          {subItem}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {item.status === 'in-progress' && (
                    <div className="mt-6 pt-6 border-t border-yellow-500/30">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-400">{t('roadmap.progress')}</span>
                        <span className="text-sm text-gold font-semibold">60%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full"
                          style={{ width: '60%' }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;
