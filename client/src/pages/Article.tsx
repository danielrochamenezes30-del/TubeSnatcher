import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { ArrowLeft, Eye, Clock, ExternalLink } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Article } from "@shared/schema";
import { Link } from "wouter";

export default function ArticlePage() {
  const [match, params] = useRoute("/article/:id");
  const articleId = params?.id;

  const { data: article, isLoading } = useQuery<Article>({
    queryKey: ["/api/articles", articleId],
    queryFn: () => 
      fetch(`/api/articles/${articleId}`)
        .then(res => {
          if (!res.ok) throw new Error('Article not found');
          return res.json();
        }),
    enabled: !!articleId
  });

  if (!match) {
    return <div>Page not found</div>;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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
    <div className="min-h-screen bg-slate-50" data-testid="page-article">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/" data-testid="link-back">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Voltar às notícias
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-6">
            <Skeleton className="h-8 w-full" />
            <div className="flex gap-4">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-6 w-20" />
            </div>
            <Skeleton className="w-full h-64" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        ) : article ? (
          <article className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
            {/* Article Header */}
            <div className="p-8 border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-3 mb-4 text-sm text-slate-500">
                <Badge 
                  className={`${getCategoryColor(article.category)} text-white`}
                  data-testid={`badge-category-${article.category}`}
                >
                  {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
                </Badge>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span data-testid="text-published-date">
                    {formatDate(article.publishedAt.toString())}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span data-testid="text-views">{article.views || 0} visualizações</span>
                </div>
              </div>
              
              <h1 className="text-3xl font-bold text-slate-800 mb-4 leading-tight" data-testid="text-article-title">
                {article.title}
              </h1>
              
              <p className="text-lg text-slate-600 leading-relaxed" data-testid="text-article-summary">
                {article.summary}
              </p>
            </div>

            {/* Article Image */}
            {article.imageUrl && (
              <div className="px-8 pt-6">
                <img 
                  src={article.imageUrl} 
                  alt={article.title}
                  className="w-full h-80 object-cover rounded-lg"
                  data-testid="img-article"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            )}

            {/* Article Content */}
            <div className="p-8">
              <div className="prose max-w-none" data-testid="text-article-content">
                {article.content.split('\n').map((paragraph, index) => (
                  paragraph.trim() && (
                    <p key={index} className="mb-4 text-slate-700 leading-relaxed">
                      {paragraph}
                    </p>
                  )
                ))}
              </div>

              {/* Tags */}
              {article.tags && article.tags.length > 0 && (
                <div className="mt-8 pt-6 border-t border-slate-200">
                  <h3 className="text-sm font-medium text-slate-500 mb-3">Tags:</h3>
                  <div className="flex flex-wrap gap-2" data-testid="container-tags">
                    {article.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" data-testid={`tag-${tag}`}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Source Attribution */}
              <div className="mt-8 pt-6 border-t border-slate-200 bg-slate-50 -mx-8 px-8 py-4 rounded-b-lg">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="text-sm text-slate-600">
                      Conteúdo adaptado de fontes confiáveis para fins educacionais
                    </p>
                    <p className="text-xs text-slate-500 mt-1" data-testid="text-source">
                      Fonte original: {article.sourceName}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(article.sourceUrl, '_blank')}
                    className="gap-2"
                    data-testid="button-view-source"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Ver fonte original
                  </Button>
                </div>
              </div>
            </div>
          </article>
        ) : (
          <div className="text-center py-12" data-testid="error-state">
            <h1 className="text-2xl font-bold text-slate-800 mb-4">Artigo não encontrado</h1>
            <p className="text-slate-600 mb-6">O artigo que você procura não existe ou foi removido.</p>
            <Link href="/">
              <Button data-testid="button-go-home">Voltar ao início</Button>
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
