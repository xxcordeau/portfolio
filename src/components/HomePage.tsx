import { portfolios } from "../data/portfolios";
import { PortfolioCard } from "./PortfolioCard";
import { useLanguage } from "../contexts/LanguageContext";

export function HomePage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-6xl mb-6">
            {t.home.hero.greeting}
            <br />
            저는 <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{t.home.hero.role}</span>입니다.
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto whitespace-pre-line">
            {t.home.hero.description}
          </p>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl mb-4">{t.home.projects.title}</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              {t.home.projects.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolios.map((portfolio) => (
              <PortfolioCard key={portfolio.id} portfolio={portfolio} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6">{t.home.contact.title}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            {t.home.contact.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:your.email@example.com"
              className="px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-full hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
            >
              {t.home.contact.emailButton}
            </a>
            <a
              href="#"
              className="px-8 py-4 bg-white dark:bg-gray-900 text-black dark:text-white rounded-full border-2 border-black dark:border-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              {t.home.contact.downloadButton}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto text-center text-sm text-gray-500 dark:text-gray-400">
          <p>{t.home.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}