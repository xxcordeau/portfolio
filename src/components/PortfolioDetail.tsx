import { useRoute, Link } from "wouter";
import { portfolios } from "../data/portfolios";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { CheckCircle2, Code2, Layers } from "lucide-react";
import { useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";

export function PortfolioDetail() {
  const [, params] = useRoute("/portfolio/:id");
  const portfolio = portfolios.find((p) => p.id === params?.id);
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.id]);

  if (!portfolio) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl mb-4">{t.detail.notFound.title}</h2>
          <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
            {t.detail.notFound.backLink}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero Section */}
      <section className="pt-32 pb-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-white dark:bg-gray-900 rounded-full text-sm border border-gray-200 dark:border-gray-800">
              {portfolio.category}
            </span>
          </div>
          <h1 className="text-6xl mb-6">{portfolio.title}</h1>
          <p className="text-2xl text-gray-600 dark:text-gray-400 mb-4">{portfolio.subtitle}</p>
          <p className="text-lg text-gray-500 dark:text-gray-400">{portfolio.price}</p>
        </div>
      </section>

      {/* Main Image */}
      <section className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <div 
            className="rounded-3xl overflow-hidden shadow-2xl"
            style={{ backgroundColor: portfolio.color }}
          >
            <ImageWithFallback
              src={portfolio.thumbnail}
              alt={portfolio.title}
              className="w-full aspect-video object-cover"
            />
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-12 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Layers className="w-6 h-6" />
              <h2 className="text-3xl">{t.detail.sections.overview}</h2>
            </div>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              {portfolio.details.overview}
            </p>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-12 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <Code2 className="w-6 h-6" />
              <h2 className="text-3xl">{t.detail.sections.technologies}</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {portfolio.details.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-12 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <CheckCircle2 className="w-6 h-6" />
              <h2 className="text-3xl">{t.detail.sections.features}</h2>
            </div>
            <div className="space-y-4">
              {portfolio.details.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mt-1">
                    <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <p className="text-lg text-gray-700 dark:text-gray-300 flex-1">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl mb-8 text-center">{t.detail.sections.gallery}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolio.details.images.map((image, index) => (
              <div key={index} className="rounded-2xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src={image}
                  alt={`${portfolio.title} - Image ${index + 1}`}
                  className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6">{t.detail.cta.title}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            {t.detail.cta.description}
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-full hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
          >
            {t.detail.cta.button}
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto text-center text-sm text-gray-500 dark:text-gray-400">
          <p>{t.detail.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}