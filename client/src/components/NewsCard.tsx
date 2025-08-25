import { Eye, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import type { Article } from "@shared/schema";

interface NewsCardProps {
  article: Article;
}

export default function NewsCard({ article }: NewsCardProps) {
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

  const formatViews = (views: number = 0) => {
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}k`;
    }
    return views.toString();
  };

  return (
    <Link href={`/article/${article.id}`} data-testid={`news-card-${article.id}`}>
      <article className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
        
        {/* Article Image */}
        {article.imageUrl && (
          <div className="relative">
            <img 
              src={article.imageUrl} 
              alt={article.title}
              className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity"
              data-testid={`news-card-image-${article.id}`}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        )}
        
        <div className="p-6">
          
          {/* Category and Time */}
          <div className="flex items-center text-xs text-slate-500 mb-2">
            <Badge 
              className={`${getCategoryColor(article.category)} text-white mr-2`}
              data-testid={`news-card-category-${article.id}`}
            >
              {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
            </Badge>
            <div className="flex items-center">
              <Clock className="h-3 w-3 mr-1" />
              <span data-testid={`news-card-time-${article.id}`}>
                {formatTimeAgo(article.publishedAt.toString())}
              </span>
            </div>
          </div>
          
          {/* Title */}
          <h3 className="text-lg font-semibold mb-2 text-slate-800 line-clamp-2 group-hover:text-primary transition-colors" 
              data-testid={`news-card-title-${article.id}`}>
            {article.title}
          </h3>
          
          {/* Summary */}
          <p className="text-slate-600 text-sm mb-3 line-clamp-3" data-testid={`news-card-summary-${article.id}`}>
            {article.summary}
          </p>
          
          {/* Footer */}
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span data-testid={`news-card-source-${article.id}`}>{article.sourceName}</span>
            <div className="flex items-center space-x-1">
              <Eye className="h-3 w-3" />
              <span data-testid={`news-card-views-${article.id}`}>{formatViews(article.views || 0)}</span>
            </div>
          </div>
          
          {/* Tags */}
          {article.tags && article.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {article.tags.slice(0, 3).map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs" data-testid={`news-card-tag-${tag}`}>
                  {tag}
                </Badge>
              ))}
              {article.tags.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{article.tags.length - 3}
                </Badge>
              )}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
