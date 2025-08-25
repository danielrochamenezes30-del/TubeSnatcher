import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import NewsCard from "@/components/NewsCard";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Article, Category } from "@shared/schema";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("todas");
  const [offset, setOffset] = useState(0);
  const [allArticles, setAllArticles] = useState<Article[]>([]);

  // Fetch categories
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  // Fetch articles
  const { 
    data: articles = [], 
    isLoading: articlesLoading,
    refetch: refetchArticles 
  } = useQuery<Article[]>({
    queryKey: ["/api/articles", selectedCategory, offset],
    queryFn: () => 
      fetch(`/api/articles?category=${selectedCategory}&offset=${offset}&limit=20`)
        .then(res => res.json())
  });

  // Update articles when new data comes in
  useEffect(() => {
    if (articles.length > 0) {
      if (offset === 0) {
        setAllArticles(articles);
      } else {
        setAllArticles(prev => [...prev, ...articles]);
      }
    }
  }, [articles, offset]);

  // Reset when category changes
  useEffect(() => {
    setOffset(0);
    setAllArticles([]);
  }, [selectedCategory]);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      if (offset === 0) {
        refetchArticles();
      }
    }, 300000);

    return () => clearInterval(interval);
  }, [offset, refetchArticles]);

  const handleLoadMore = () => {
    setOffset(prev => prev + 20);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  const featuredArticle = allArticles[0];
  const displayArticles = allArticles.slice(1);

  return (
    <div className="min-h-screen bg-slate-50" data-testid="page-home">
      <Header />
      
      {featuredArticle && (
        <HeroSection article={featuredArticle} />
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* News Content */}
          <div className="lg:col-span-3">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 mb-8" data-testid="category-filters">
              <Button
                variant={selectedCategory === "todas" ? "default" : "outline"}
                onClick={() => handleCategoryChange("todas")}
                data-testid="category-button-todas"
              >
                Todas
              </Button>
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.name ? "default" : "outline"}
                  onClick={() => handleCategoryChange(category.name)}
                  data-testid={`category-button-${category.name}`}
                >
                  {category.displayName}
                </Button>
              ))}
            </div>

            {/* News Grid */}
            {articlesLoading && offset === 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                    <Skeleton className="w-full h-48" />
                    <div className="p-6 space-y-3">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-6 w-full" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : displayArticles.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8" data-testid="news-grid">
                  {displayArticles.map((article) => (
                    <NewsCard key={article.id} article={article} />
                  ))}
                </div>

                {/* Load More Button */}
                <div className="text-center">
                  <Button
                    onClick={handleLoadMore}
                    disabled={articlesLoading}
                    className="px-8 py-3"
                    data-testid="button-load-more"
                  >
                    {articlesLoading ? "Carregando..." : "Carregar Mais Notícias"}
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center py-12" data-testid="empty-state">
                <p className="text-slate-500">Nenhuma notícia encontrada para esta categoria.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <Sidebar />
        </div>
      </main>

      <Footer />
    </div>
  );
}
