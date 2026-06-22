import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const languages = [
    { code: 'fr', flag: '🇫🇷', name: 'FR' },
    { code: 'ar', flag: '🇸🇦', name: 'AR' },
    { code: 'so', flag: '🇸🇴', name: 'SO' },
  ];

  useEffect(() => {
    document.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    localStorage.setItem('language', code);
  };

  return (
    <div className="flex gap-1">
      {languages.map(lang => (
        <button
          key={lang.code}
          onClick={() => changeLanguage(lang.code)}
          className={`px-2 py-1 rounded-lg text-sm font-bold transition ${
            i18n.language === lang.code
              ? 'bg-white text-blue-600'
              : 'bg-blue-700 text-white hover:bg-blue-500'
          }`}
        >
          {lang.flag} {lang.name}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitcher