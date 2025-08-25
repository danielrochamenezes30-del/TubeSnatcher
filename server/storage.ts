import { type User, type InsertUser, type Article, type InsertArticle, type Category, type InsertCategory, type Newsletter, type InsertNewsletter } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Article methods
  getArticles(limit?: number, offset?: number, category?: string): Promise<Article[]>;
  getArticle(id: string): Promise<Article | undefined>;
  getArticleByUrl(sourceUrl: string): Promise<Article | undefined>;
  createArticle(article: InsertArticle): Promise<Article>;
  updateArticle(id: string, article: Partial<Article>): Promise<Article | undefined>;
  deleteArticle(id: string): Promise<boolean>;
  incrementArticleViews(id: string): Promise<void>;
  getPopularArticles(limit?: number): Promise<Article[]>;
  searchArticles(query: string): Promise<Article[]>;

  // Category methods
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  getCategoryByName(name: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Newsletter methods
  getNewsletters(): Promise<Newsletter[]>;
  createNewsletter(newsletter: InsertNewsletter): Promise<Newsletter>;
  deleteNewsletter(email: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private articles: Map<string, Article>;
  private categories: Map<string, Category>;
  private newsletters: Map<string, Newsletter>;

  constructor() {
    this.users = new Map();
    this.articles = new Map();
    this.categories = new Map();
    this.newsletters = new Map();
    
    // Initialize default categories and sample data
    this.initializeCategories();
    this.initializeSampleArticles();
  }

  private async initializeCategories() {
    const defaultCategories = [
      { name: "tecnologia", displayName: "Tecnologia", color: "#0EA5E9", isActive: true },
      { name: "negocios", displayName: "Negócios", color: "#10B981", isActive: true },
      { name: "ciencia", displayName: "Ciência", color: "#8B5CF6", isActive: true },
      { name: "esportes", displayName: "Esportes", color: "#F59E0B", isActive: true },
      { name: "mundo", displayName: "Mundo", color: "#EF4444", isActive: true },
      { name: "geral", displayName: "Geral", color: "#64748B", isActive: true }
    ];

    for (const cat of defaultCategories) {
      await this.createCategory(cat);
    }
  }

  private async initializeSampleArticles() {
    const sampleArticles = [
      {
        title: "Inteligência Artificial Revoluciona Mercado de Tecnologia",
        originalTitle: "AI Revolution in Tech Market",
        content: "A inteligência artificial está transformando rapidamente o cenário tecnológico global. Empresas de diversos setores estão investindo massivamente em soluções de IA para melhorar eficiência, reduzir custos e criar novos produtos e serviços.\n\nSegundo especialistas, o mercado de IA deve crescer exponencialmente nos próximos anos, com investimentos chegando a trilhões de dólares globalmente.\n\nAs aplicações vão desde chatbots inteligentes até sistemas complexos de análise de dados, prometendo revolucionar a forma como trabalhamos e vivemos.",
        originalContent: "Original AI content about market revolution.",
        summary: "Mercado de IA cresce exponencialmente com investimentos trilionários previstos para os próximos anos, revolucionando diversos setores.",
        category: "tecnologia",
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
        sourceUrl: "https://example.com/ai-revolution",
        sourceName: "TechNews Brasil",
        publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        isPublished: true,
        tags: ["IA", "Tecnologia", "Mercado", "Inovação"]
      },
      {
        title: "Novo Descobrimento Científico Pode Revolucionar Medicina",
        originalTitle: "Medical Breakthrough Discovery",
        content: "Pesquisadores brasileiros fizeram uma descoberta revolucionária que pode mudar para sempre o tratamento de doenças crônicas. O estudo, conduzido em laboratórios de ponta, identificou um novo mecanismo celular anteriormente desconhecido.\n\nA descoberta promete abrir caminho para tratamentos mais eficazes e menos invasivos, beneficiando milhões de pacientes ao redor do mundo.\n\nOs resultados foram publicados em revista científica de prestígio internacional e já despertaram interesse da comunidade médica global.",
        originalContent: "Original medical research content.",
        summary: "Pesquisadores brasileiros descobrem novo mecanismo celular que pode revolucionar tratamentos médicos para doenças crônicas.",
        category: "ciencia",
        imageUrl: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=400&fit=crop",
        sourceUrl: "https://example.com/medical-breakthrough",
        sourceName: "Ciência Hoje",
        publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
        isPublished: true,
        tags: ["Medicina", "Pesquisa", "Saúde", "Ciência"]
      },
      {
        title: "Mercado Financeiro Apresenta Crescimento Surpreendente",
        originalTitle: "Financial Market Growth",
        content: "O mercado financeiro brasileiro surpreendeu analistas com crescimento acima das expectativas no último trimestre. Fatores como estabilidade política e reformas econômicas contribuíram para esse cenário positivo.\n\nInvestidores estão otimistas com as perspectivas futuras, e novas empresas estão planejando abrir capital na bolsa de valores.\n\nEspecialistas recomendam cautela, mas reconhecem sinais promissores para a economia nacional nos próximos meses.",
        originalContent: "Original financial market content.",
        summary: "Mercado financeiro brasileiro supera expectativas com crescimento robusto impulsionado por estabilidade política e reformas.",
        category: "negocios",
        imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop",
        sourceUrl: "https://example.com/financial-growth",
        sourceName: "Economia & Negócios",
        publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
        isPublished: true,
        tags: ["Finanças", "Economia", "Bolsa", "Investimentos"]
      },
      {
        title: "Copa do Mundo de Futebol: Brasil se Prepara para Nova Disputa",
        originalTitle: "World Cup Brazil Preparation",
        content: "A Seleção Brasileira intensifica os preparativos para a próxima Copa do Mundo com treinamentos rigorosos e convocação de novos talentos. O técnico aposta em uma mistura de experiência e juventude.\n\nTorcedores estão animados com as perspectivas da equipe, que promete um futebol ofensivo e atrativo.\n\nOs jogos de preparação têm mostrado evolução tática e boa forma física dos atletas, aumentando as expectativas para a competição.",
        originalContent: "Original World Cup content.",
        summary: "Seleção Brasileira se prepara intensivamente para Copa do Mundo com nova estratégia e mistura de veteranos e jovens talentos.",
        category: "esportes",
        imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=400&fit=crop",
        sourceUrl: "https://example.com/brazil-world-cup",
        sourceName: "Esporte Total",
        publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
        isPublished: true,
        tags: ["Futebol", "Copa do Mundo", "Seleção", "Esportes"]
      },
      {
        title: "Mudanças Climáticas: Países Unidos em Nova Iniciativa Global",
        originalTitle: "Climate Change Global Initiative",
        content: "Líderes mundiais anunciam nova iniciativa conjunta para combater as mudanças climáticas, com investimentos recordes em energia renovável e tecnologias sustentáveis.\n\nA proposta inclui metas ambiciosas de redução de emissões e programas de reflorestamento em escala global.\n\nEspecialistas consideram a iniciativa um marco importante na luta contra o aquecimento global, mas alertam que a implementação será crucial para o sucesso.",
        originalContent: "Original climate change content.",
        summary: "Nova iniciativa global contra mudanças climáticas une países com investimentos recordes em energia renovável e sustentabilidade.",
        category: "mundo",
        imageUrl: "https://images.unsplash.com/photo-1569163139394-de44cb2e31d0?w=800&h=400&fit=crop",
        sourceUrl: "https://example.com/climate-initiative",
        sourceName: "Mundo Sustentável",
        publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
        isPublished: true,
        tags: ["Clima", "Sustentabilidade", "Meio Ambiente", "Global"]
      },
      {
        title: "Nova Tendência: Trabalho Remoto Permanece Popular",
        originalTitle: "Remote Work Trend Continues",
        content: "Pesquisa recente mostra que o trabalho remoto continua sendo a preferência de muitos profissionais, mesmo com o retorno gradual aos escritórios.\n\nEmpresas estão adaptando suas políticas para oferecer flexibilidade, reconhecendo os benefícios tanto para funcionários quanto para a organização.\n\nA tendência está moldando o futuro do trabalho, com novas ferramentas e metodologias sendo desenvolvidas especificamente para equipes distribuídas.",
        originalContent: "Original remote work content.",
        summary: "Trabalho remoto mantém popularidade com empresas adaptando políticas para oferecer maior flexibilidade aos funcionários.",
        category: "geral",
        imageUrl: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=400&fit=crop",
        sourceUrl: "https://example.com/remote-work-trend",
        sourceName: "Carreira & Trabalho",
        publishedAt: new Date(Date.now() - 16 * 60 * 60 * 1000), // 16 hours ago
        isPublished: true,
        tags: ["Trabalho", "Remoto", "Carreira", "Produtividade"]
      }
    ];

    for (const articleData of sampleArticles) {
      await this.createArticle(articleData);
    }
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      isAdmin: false,
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  // Article methods
  async getArticles(limit = 50, offset = 0, category?: string): Promise<Article[]> {
    let articles = Array.from(this.articles.values())
      .filter(article => article.isPublished);

    if (category && category !== "todas") {
      articles = articles.filter(article => 
        article.category.toLowerCase() === category.toLowerCase()
      );
    }

    return articles
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(offset, offset + limit);
  }

  async getArticle(id: string): Promise<Article | undefined> {
    return this.articles.get(id);
  }

  async getArticleByUrl(sourceUrl: string): Promise<Article | undefined> {
    return Array.from(this.articles.values()).find(
      article => article.sourceUrl === sourceUrl
    );
  }

  async createArticle(insertArticle: InsertArticle): Promise<Article> {
    const id = randomUUID();
    const article: Article = {
      ...insertArticle,
      id,
      views: 0,
      rewrittenAt: new Date(),
      tags: insertArticle.tags as string[] || [],
      imageUrl: insertArticle.imageUrl || null
    };
    this.articles.set(id, article);
    return article;
  }

  async updateArticle(id: string, updateData: Partial<Article>): Promise<Article | undefined> {
    const article = this.articles.get(id);
    if (!article) return undefined;

    const updatedArticle = { ...article, ...updateData };
    this.articles.set(id, updatedArticle);
    return updatedArticle;
  }

  async deleteArticle(id: string): Promise<boolean> {
    return this.articles.delete(id);
  }

  async incrementArticleViews(id: string): Promise<void> {
    const article = this.articles.get(id);
    if (article) {
      article.views = (article.views || 0) + 1;
      this.articles.set(id, article);
    }
  }

  async getPopularArticles(limit = 10): Promise<Article[]> {
    return Array.from(this.articles.values())
      .filter(article => article.isPublished)
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, limit);
  }

  async searchArticles(query: string): Promise<Article[]> {
    const searchTerm = query.toLowerCase();
    return Array.from(this.articles.values())
      .filter(article => 
        article.isPublished && (
          article.title.toLowerCase().includes(searchTerm) ||
          article.content.toLowerCase().includes(searchTerm) ||
          article.summary.toLowerCase().includes(searchTerm)
        )
      )
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, 20);
  }

  // Category methods
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values())
      .filter(cat => cat.isActive)
      .sort((a, b) => a.displayName.localeCompare(b.displayName));
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async getCategoryByName(name: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(
      cat => cat.name.toLowerCase() === name.toLowerCase()
    );
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    // Check if category already exists
    const existing = await this.getCategoryByName(insertCategory.name);
    if (existing) return existing;

    const id = randomUUID();
    const category: Category = { ...insertCategory, id, isActive: insertCategory.isActive ?? true };
    this.categories.set(id, category);
    return category;
  }

  // Newsletter methods
  async getNewsletters(): Promise<Newsletter[]> {
    return Array.from(this.newsletters.values())
      .filter(newsletter => newsletter.isActive);
  }

  async createNewsletter(insertNewsletter: InsertNewsletter): Promise<Newsletter> {
    // Check if email already exists
    const existing = Array.from(this.newsletters.values()).find(
      newsletter => newsletter.email === insertNewsletter.email
    );
    if (existing) return existing;

    const id = randomUUID();
    const newsletter: Newsletter = { 
      ...insertNewsletter, 
      id, 
      isActive: true,
      subscribedAt: new Date() 
    };
    this.newsletters.set(id, newsletter);
    return newsletter;
  }

  async deleteNewsletter(email: string): Promise<boolean> {
    const newsletter = Array.from(this.newsletters.values()).find(
      n => n.email === email
    );
    if (newsletter) {
      return this.newsletters.delete(newsletter.id);
    }
    return false;
  }
}

export const storage = new MemStorage();
