import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import { Link } from "wouter";
import type { Article } from "@shared/schema";

interface HeroSectionProps {
  article: Article;
}

export default function HeroSection({ article }: HeroSectionProps) {
  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Há poucos minutos";
    if (diffInHours === 1) return "Há 1 hora";
    if (diffInHours < 24) return `Há ${diffInHours} horas`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return "Há 1 dia";
    return `Há ${diffInDays} dias`;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      tecnologia: "bg-blue-500",
      negocios: "bg-green-500", 
      ciencia: "bg-purple-500",
      esportes: "bg-orange-500",
      mundo: "bg-red-500",
      geral: "bg-gray-500"
    };
    return colors[category] || colors.geral;
  };

  return (
    <section className="bg-primary text-white py-8" data-testid="hero-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Feature */}
          <Link href={`/article/${article.id}`} className="lg:col-span-2 group cursor-pointer" data-testid="hero-main-article">
            <div className="relative">
              {article.imageUrl && (
                <img 
                  src={article.imageUrl} 
                  alt={article.title}
                  className="w-full h-64 object-cover rounded-lg mb-4 group-hover:opacity-90 transition-opacity"
                  data-testid="hero-article-image"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              )}
              
              <Badge 
                className={`${getCategoryColor(article.category)} text-white mb-2`}
                data-testid="hero-article-category"
              >
                {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
              </Badge>
              
              <h2 className="text-3xl font-bold mb-2 group-hover:text-blue-100 transition-colors" data-testid="hero-article-title">
                {article.title}
              </h2>
              
              <p className="text-blue-100 mb-4 text-lg leading-relaxed" data-testid="hero-article-summary">
                {article.summary}
              </p>
              
              <div className="flex items-center text-sm text-blue-200">
                <Clock className="h-4 w-4 mr-2" />
                <span data-testid="hero-article-time">{formatTimeAgo(article.publishedAt.toString())}</span>
                <span className="mx-2">•</span>
                <span data-testid="hero-article-source">{article.sourceName}</span>
              </div>
            </div>
          </Link>

          {/* Trending Topics */}
          <div className="bg-blue-800 rounded-lg p-6" data-testid="trending-topics">
            <h3 className="text-xl font-semibold mb-4">Trending Topics</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <span className="bg-accent text-white text-xs px-2 py-1 rounded mr-3">#1</span>
                <span className="text-sm">IA e Automação</span>
              </div>
              <div className="flex items-center">
                <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded mr-3">#2</span>
                <span className="text-sm">Mercado Financeiro</span>
              </div>
              <div className="flex items-center">
                <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded mr-3">#3</span>
                <span className="text-sm">Sustentabilidade</span>
              </div>
              <div className="flex items-center">
                <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded mr-3">#4</span>
                <span className="text-sm">Startups</span>
              </div>
              <div className="flex items-center">
                <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded mr-3">#5</span>
                <span className="text-sm">Tecnologia</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
