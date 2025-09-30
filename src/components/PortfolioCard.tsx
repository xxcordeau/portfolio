import { Link } from "wouter";
import { Portfolio } from "../data/portfolios";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PortfolioCardProps {
  portfolio: Portfolio;
}

export function PortfolioCard({ portfolio }: PortfolioCardProps) {
  return (
    <Link href={`/portfolio/${portfolio.id}`} className="group block">
      <div className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl dark:shadow-gray-900/50 transition-shadow duration-300">
        <div 
          className="relative aspect-[4/3] overflow-hidden"
          style={{ backgroundColor: portfolio.color }}
        >
          <ImageWithFallback
            src={portfolio.thumbnail}
            alt={portfolio.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div className="flex-1">
              <h3 className="mb-1">{portfolio.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{portfolio.subtitle}</p>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
              {portfolio.price}
            </div>
          </div>
          
          <div className="mt-4">
            <span className="inline-block px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs text-gray-700 dark:text-gray-300">
              {portfolio.category}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}