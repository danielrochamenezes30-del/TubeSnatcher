import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Menu, X, Newspaper } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { Category, Article } from "@shared/schema";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Article[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const handleSearch = async (query: string) => {
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const response = await fetch(`/api/articles/search/${encodeURIComponent(query)}`);
      const results = await response.json();
      setSearchResults(results);
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults([]);
    }
    setIsSearching(false);
  };

  const handleSearchInput = (value: string) => {
    setSearchQuery(value);
    
    // Debounce search
    setTimeout(() => {
      if (value === searchQuery) {
        handleSearch(value);
      }
    }, 300);
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm" data-testid="header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" data-testid="link-logo">
            <Newspaper className="text-primary text-2xl" />
            <h1 className="text-2xl font-bold text-primary">NewsAI</h1>
            <Badge variant="secondary" className="bg-accent text-white text-xs" data-testid="badge-beta">
              BETA
            </Badge>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8" data-testid="nav-desktop">
            <Link href="/" data-testid="nav-link-inicio">
              <Button variant="ghost" className="text-slate-700 hover:text-primary font-medium">
                Início
              </Button>
            </Link>
            {categories.slice(0, 5).map((category) => (
              <Link key={category.id} href={`/?category=${category.name}`} data-testid={`nav-link-${category.name}`}>
                <Button variant="ghost" className="text-slate-700 hover:text-primary font-medium">
                  {category.displayName}
                </Button>
              </Link>
            ))}
          </nav>

          {/* Search & Mobile Menu */}
          <div className="flex items-center space-x-4">
            
            {/* Search */}
            <div className="relative hidden sm:block" data-testid="search-container">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Buscar notícias..."
                  value={searchQuery}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  className="w-64 pl-10 pr-4"
                  data-testid="input-search"
                />
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              </div>
              
              {/* Search Results Dropdown */}
              {searchQuery.length > 1 && (
                <div className="absolute top-full left-0 right-0 bg-white border border-slate-200 rounded-lg shadow-lg mt-1 max-h-80 overflow-y-auto z-50" data-testid="search-results">
                  {isSearching ? (
                    <div className="p-4 text-center text-slate-500">Buscando...</div>
                  ) : searchResults.length > 0 ? (
                    searchResults.map((article) => (
                      <Link key={article.id} href={`/article/${article.id}`} data-testid={`search-result-${article.id}`}>
                        <div className="p-3 hover:bg-slate-50 border-b border-slate-100 cursor-pointer">
                          <h4 className="font-medium text-sm text-slate-800 line-clamp-2 mb-1">
                            {article.title}
                          </h4>
                          <p className="text-xs text-slate-500">
                            {article.category} • {article.sourceName}
                          </p>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <div className="p-4 text-center text-slate-500">Nenhum resultado encontrado</div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              data-testid="button-mobile-menu"
            >
              {showMobileMenu ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {showMobileMenu && (
          <div className="md:hidden py-4 border-t border-slate-200" data-testid="nav-mobile">
            <div className="space-y-2">
              <Link href="/" data-testid="mobile-nav-link-inicio">
                <Button variant="ghost" className="w-full justify-start text-slate-700 hover:text-primary">
                  Início
                </Button>
              </Link>
              {categories.map((category) => (
                <Link key={category.id} href={`/?category=${category.name}`} data-testid={`mobile-nav-link-${category.name}`}>
                  <Button variant="ghost" className="w-full justify-start text-slate-700 hover:text-primary">
                    {category.displayName}
                  </Button>
                </Link>
              ))}
            </div>
            
            {/* Mobile Search */}
            <div className="mt-4 sm:hidden">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Buscar notícias..."
                  value={searchQuery}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  className="w-full pl-10"
                  data-testid="input-mobile-search"
                />
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
