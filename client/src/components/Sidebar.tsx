import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Article } from "@shared/schema";

export default function Sidebar() {
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const { toast } = useToast();

  // Fetch popular articles
  const { data: popularArticles = [], isLoading: popularLoading } = useQuery<Article[]>({
    queryKey: ["/api/articles/popular"],
    queryFn: () => fetch("/api/articles/popular?limit=5").then(res => res.json())
  });

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes("@")) {
      toast({
        title: "Erro",
        description: "Por favor, insira um e-mail válido.",
        variant: "destructive"
      });
      return;
    }

    setIsSubscribing(true);

    try {
      await apiRequest("POST", "/api/newsletter/subscribe", { email });
      
      toast({
        title: "Sucesso!",
        description: "Você foi inscrito na nossa newsletter.",
        variant: "default"
      });
      
      setEmail("");
    } catch (error) {
      toast({
        title: "Erro",
        description: "Falha ao se inscrever. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <aside className="lg:col-span-1 space-y-6" data-testid="sidebar">
      
      {/* Ad Space 1 */}
      <div className="bg-slate-100 border-2 border-dashed border-slate-300 rounded-lg p-8 text-center" data-testid="ad-space-1">
        <div className="text-slate-400 text-2xl mb-2">📢</div>
        <p className="text-slate-500 text-sm font-medium">Espaço Publicitário</p>
        <p className="text-xs text-slate-400 mt-1">300x250px</p>
        <p className="text-xs text-slate-400 mt-2">Anuncie aqui e alcance milhares de leitores diariamente</p>
      </div>

      {/* Most Read */}
      <Card data-testid="most-read-section">
        <CardHeader>
          <CardTitle className="text-lg">Mais Lidas</CardTitle>
        </CardHeader>
        <CardContent>
          {popularLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex space-x-3">
                  <Skeleton className="w-6 h-6 rounded" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
              ))}
            </div>
          ) : popularArticles.length > 0 ? (
            <div className="space-y-4">
              {popularArticles.map((article, index) => (
                <div key={article.id} className="flex space-x-3" data-testid={`popular-article-${index + 1}`}>
                  <Badge variant="outline" className="min-w-[24px] h-6 flex items-center justify-center text-primary font-bold">
                    {index + 1}
                  </Badge>
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-slate-800 mb-1 line-clamp-2 hover:text-primary cursor-pointer"
                        data-testid={`popular-article-title-${index + 1}`}>
                      {article.title}
                    </h4>
                    <p className="text-xs text-slate-500" data-testid={`popular-article-views-${index + 1}`}>
                      {article.views || 0} visualizações
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">Nenhum artigo popular encontrado.</p>
          )}
        </CardContent>
      </Card>

      {/* Newsletter Signup */}
      <Card className="bg-gradient-to-r from-primary to-accent text-white" data-testid="newsletter-section">
        <CardHeader>
          <CardTitle className="text-lg">Newsletter</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-blue-100 text-sm mb-4">
            Receba as principais notícias no seu email diariamente
          </p>
          <form onSubmit={handleNewsletterSubmit} className="space-y-3">
            <Input
              type="email"
              placeholder="Seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white text-slate-800 placeholder-slate-400 border-0"
              data-testid="input-newsletter-email"
              required
            />
            <Button
              type="submit"
              disabled={isSubscribing}
              className="w-full bg-white text-primary hover:bg-slate-50 disabled:opacity-50"
              data-testid="button-newsletter-subscribe"
            >
              {isSubscribing ? "Inscrevendo..." : "Inscrever-se"}
            </Button>
          </form>
          <p className="text-xs text-blue-100 mt-3">
            * Seus dados estão seguros e você pode cancelar a qualquer momento
          </p>
        </CardContent>
      </Card>

      {/* Ad Space 2 */}
      <div className="bg-slate-100 border-2 border-dashed border-slate-300 rounded-lg p-8 text-center" data-testid="ad-space-2">
        <div className="text-slate-400 text-2xl mb-2">📱</div>
        <p className="text-slate-500 text-sm font-medium">Espaço Publicitário</p>
        <p className="text-xs text-slate-400 mt-1">300x600px</p>
        <p className="text-xs text-slate-400 mt-2">Banner lateral para máxima visibilidade</p>
      </div>

      {/* Stats Card */}
      <Card data-testid="stats-section">
        <CardHeader>
          <CardTitle className="text-lg">NewsAI Stats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Artigos Publicados</span>
              <Badge variant="secondary" data-testid="stats-articles">500+</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Leitores Ativos</span>
              <Badge variant="secondary" data-testid="stats-readers">10k+</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Atualizações Diárias</span>
              <Badge variant="secondary" data-testid="stats-updates">50+</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">IA Processing</span>
              <Badge className="bg-green-500 text-white" data-testid="stats-ai">ATIVO</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
}
