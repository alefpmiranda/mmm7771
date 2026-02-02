import { useLanguage } from '../contexts/LanguageContext';

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex gap-2">
      <button
        onClick={() => setLanguage('pt')}
        className={`text-gray-300 hover:text-gold transition-colors ${
          language === 'pt' ? 'text-gold' : ''
        }`}
        title="Português"
      >
        <span className="text-xl">🇧🇷</span>
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`text-gray-300 hover:text-gold transition-colors ${
          language === 'en' ? 'text-gold' : ''
        }`}
        title="English"
      >
        <span className="text-xl">🇺🇸</span>
      </button>
    </div>
  );
};

export default LanguageSelector;
