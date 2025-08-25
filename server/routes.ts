import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { NewsService } from "./services/newsService";
import { AIService } from "./services/aiService";
import { insertArticleSchema, insertNewsletterSchema } from "@shared/schema";
import { z } from "zod";

const newsService = new NewsService();
const aiService = new AIService();

// Cache for processed news to avoid re-processing
const processedUrls = new Set<string>();

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all articles with pagination and filtering
  app.get("/api/articles", async (req, res) => {
    try {
      const limit = Math.min(parseInt(req.query.limit as string) || 20, 50);
      const offset = parseInt(req.query.offset as string) || 0;
      const category = req.query.category as string;
      
      const articles = await storage.getArticles(limit, offset, category);
      res.json(articles);
    } catch (error) {
      console.error("Error fetching articles:", error);
      res.status(500).json({ error: "Failed to fetch articles" });
    }
  });

  // Get single article by ID
  app.get("/api/articles/:id", async (req, res) => {
    try {
      const article = await storage.getArticle(req.params.id);
      if (!article) {
        return res.status(404).json({ error: "Article not found" });
      }
      
      // Increment view count
      await storage.incrementArticleViews(req.params.id);
      
      res.json(article);
    } catch (error) {
      console.error("Error fetching article:", error);
      res.status(500).json({ error: "Failed to fetch article" });
    }
  });

  // Search articles
  app.get("/api/articles/search/:query", async (req, res) => {
    try {
      const query = decodeURIComponent(req.params.query);
      if (!query || query.length < 2) {
        return res.status(400).json({ error: "Search query too short" });
      }
      
      const articles = await storage.searchArticles(query);
      res.json(articles);
    } catch (error) {
      console.error("Error searching articles:", error);
      res.status(500).json({ error: "Failed to search articles" });
    }
  });

  // Get popular articles
  app.get("/api/articles/popular", async (req, res) => {
    try {
      const limit = Math.min(parseInt(req.query.limit as string) || 10, 20);
      const articles = await storage.getPopularArticles(limit);
      res.json(articles);
    } catch (error) {
      console.error("Error fetching popular articles:", error);
      res.status(500).json({ error: "Failed to fetch popular articles" });
    }
  });

  // Get categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  // Subscribe to newsletter
  app.post("/api/newsletter/subscribe", async (req, res) => {
    try {
      const validatedData = insertNewsletterSchema.parse(req.body);
      const newsletter = await storage.createNewsletter(validatedData);
      res.status(201).json(newsletter);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid email address" });
      }
      console.error("Error subscribing to newsletter:", error);
      res.status(500).json({ error: "Failed to subscribe to newsletter" });
    }
  });

  // Fetch and process news (admin endpoint)
  app.post("/api/admin/fetch-news", async (req, res) => {
    try {
      console.log("Starting news fetch and processing...");
      
      // Fetch raw news
      const rawNews = await newsService.fetchAllNews();
      console.log(`Fetched ${rawNews.length} raw news items`);
      
      let processedCount = 0;
      let errorCount = 0;

      // Process each news item
      for (const newsItem of rawNews) {
        try {
          // Skip if already processed
          if (processedUrls.has(newsItem.link)) {
            continue;
          }

          // Check if article already exists
          const existing = await storage.getArticleByUrl(newsItem.link);
          if (existing) {
            processedUrls.add(newsItem.link);
            continue;
          }

          // Skip if content is too short
          if (!newsItem.description || newsItem.description.length < 100) {
            continue;
          }

          console.log(`Processing: ${newsItem.title}`);

          // Rewrite content using AI
          const rewrittenContent = await aiService.rewriteArticle(
            newsItem.title,
            newsItem.description,
            newsItem.link
          );

          // Create article in storage
          const articleData = {
            title: rewrittenContent.title,
            originalTitle: newsItem.title,
            content: rewrittenContent.content,
            originalContent: newsItem.description,
            summary: rewrittenContent.summary,
            category: rewrittenContent.category,
            imageUrl: newsItem.imageUrl,
            sourceUrl: newsItem.link,
            sourceName: newsItem.source,
            publishedAt: new Date(newsItem.pubDate),
            isPublished: true,
            tags: rewrittenContent.tags
          };

          const validatedArticle = insertArticleSchema.parse(articleData);
          await storage.createArticle(validatedArticle);
          
          processedUrls.add(newsItem.link);
          processedCount++;

          // Add delay to avoid rate limiting
          await new Promise(resolve => setTimeout(resolve, 1000));

        } catch (error) {
          console.error(`Error processing news item "${newsItem.title}":`, error);
          errorCount++;
          
          // Continue processing other items
          continue;
        }
      }

      console.log(`News processing complete. Processed: ${processedCount}, Errors: ${errorCount}`);
      res.json({ 
        message: "News fetch and processing complete", 
        processed: processedCount,
        errors: errorCount,
        total: rawNews.length
      });

    } catch (error) {
      console.error("Error in news processing:", error);
      res.status(500).json({ error: "Failed to fetch and process news" });
    }
  });

  // Auto-fetch news endpoint (can be called periodically)
  app.post("/api/auto-fetch", async (req, res) => {
    try {
      // Fetch recent news (last 6 hours)
      const rawNews = await newsService.fetchAllNews();
      const recentNews = rawNews.slice(0, 10); // Process only latest 10 items
      
      let processedCount = 0;

      for (const newsItem of recentNews) {
        try {
          if (processedUrls.has(newsItem.link)) continue;
          
          const existing = await storage.getArticleByUrl(newsItem.link);
          if (existing) {
            processedUrls.add(newsItem.link);
            continue;
          }

          if (!newsItem.description || newsItem.description.length < 100) continue;

          const rewrittenContent = await aiService.rewriteArticle(
            newsItem.title,
            newsItem.description,
            newsItem.link
          );

          const articleData = {
            title: rewrittenContent.title,
            originalTitle: newsItem.title,
            content: rewrittenContent.content,
            originalContent: newsItem.description,
            summary: rewrittenContent.summary,
            category: rewrittenContent.category,
            imageUrl: newsItem.imageUrl,
            sourceUrl: newsItem.link,
            sourceName: newsItem.source,
            publishedAt: new Date(newsItem.pubDate),
            isPublished: true,
            tags: rewrittenContent.tags
          };

          const validatedArticle = insertArticleSchema.parse(articleData);
          await storage.createArticle(validatedArticle);
          
          processedUrls.add(newsItem.link);
          processedCount++;

          await new Promise(resolve => setTimeout(resolve, 2000));

        } catch (error) {
          console.error(`Error processing news item:`, error);
          continue;
        }
      }

      res.json({ 
        message: "Auto-fetch complete", 
        processed: processedCount 
      });

    } catch (error) {
      console.error("Error in auto-fetch:", error);
      res.status(500).json({ error: "Auto-fetch failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
