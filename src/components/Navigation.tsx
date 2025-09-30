import { ArrowLeft, Moon, Sun, Languages } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useTheme } from "../contexts/ThemeContext";
import { useLanguage } from "../contexts/LanguageContext";

export function Navigation() {
  const [location] = useLocation();
  const isHome = location === "/";
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "ko" ? "en" : "ko");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-60 transition-opacity">
          {!isHome && <ArrowLeft className="w-5 h-5" />}
          <span className="text-xl">{t.nav.portfolio}</span>
        </Link>
        
        <div className="flex items-center gap-8">
          <Link href="/" className="text-sm hover:opacity-60 transition-opacity">
            {t.nav.projects}
          </Link>
          <a href="#contact" className="text-sm hover:opacity-60 transition-opacity">
            {t.nav.contact}
          </a>
          <button
            onClick={toggleLanguage}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-1"
            aria-label="Toggle language"
          >
            <Languages className="w-5 h-5" />
            <span className="text-xs">{language.toUpperCase()}</span>
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}