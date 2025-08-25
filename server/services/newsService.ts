import { parseStringPromise } from "xml2js";

export interface RawNewsItem {
  title: string;
  description: string;
  link: string;
  pubDate: string;
  source: string;
  category?: string;
  imageUrl?: string;
}

export class NewsService {
  private readonly GOOGLE_NEWS_RSS_FEEDS = {
    general: "https://news.google.com/rss?hl=pt-BR&gl=BR&ceid=BR:pt-419",
    technology: "https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRFZ4ZERBU0FtdDBMekF4TmcQAQ?hl=pt-BR&gl=BR&ceid=BR:pt-419",
    business: "https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRFpqZW5RU0FtdDBMekF4TmcQAQ?hl=pt-BR&gl=BR&ceid=BR:pt-419",
    science: "https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRFpqZW5RU0FtdDBMekF4TmcQAQ?hl=pt-BR&gl=BR&ceid=BR:pt-419",
    sports: "https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRFZ6ZG1nc0FtdDBMekF4TmcQAQ?hl=pt-BR&gl=BR&ceid=BR:pt-419",
    world: "https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRFZ6ZG1nc0FtdDBMekF4TmcQAQ?hl=pt-BR&gl=BR&ceid=BR:pt-419"
  };

  async fetchNewsByCategory(category: keyof typeof this.GOOGLE_NEWS_RSS_FEEDS): Promise<RawNewsItem[]> {
    try {
      const rssUrl = this.GOOGLE_NEWS_RSS_FEEDS[category];
      const response = await fetch(rssUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch RSS feed: ${response.statusText}`);
      }

      const xmlData = await response.text();
      const parsedData = await parseStringPromise(xmlData);

      const items = parsedData.rss?.channel?.[0]?.item || [];
      
      return items.map((item: any): RawNewsItem => ({
        title: this.cleanHtmlTags(item.title?.[0] || ""),
        description: this.cleanHtmlTags(item.description?.[0] || ""),
        link: item.link?.[0] || "",
        pubDate: item.pubDate?.[0] || new Date().toISOString(),
        source: this.extractSourceName(item.source?.[0]?._ || item.link?.[0] || ""),
        category: category,
        imageUrl: this.extractImageUrl(item.description?.[0] || "")
      }));
    } catch (error) {
      console.error(`Error fetching news for category ${category}:`, error);
      return [];
    }
  }

  async fetchAllNews(): Promise<RawNewsItem[]> {
    const categories = Object.keys(this.GOOGLE_NEWS_RSS_FEEDS) as Array<keyof typeof this.GOOGLE_NEWS_RSS_FEEDS>;
    const newsPromises = categories.map(category => this.fetchNewsByCategory(category));
    const newsArrays = await Promise.all(newsPromises);
    
    return newsArrays.flat().slice(0, 50); // Limit to 50 most recent articles
  }

  private cleanHtmlTags(text: string): string {
    return text.replace(/<[^>]*>/g, "").trim();
  }

  private extractSourceName(source: string): string {
    if (!source) return "Fonte desconhecida";
    
    try {
      const url = new URL(source);
      return url.hostname.replace("www.", "");
    } catch {
      return source.substring(0, 50);
    }
  }

  private extractImageUrl(description: string): string | undefined {
    const imgMatch = description.match(/<img[^>]+src="([^"]+)"/);
    return imgMatch ? imgMatch[1] : undefined;
  }

  async searchNews(query: string): Promise<RawNewsItem[]> {
    try {
      const encodedQuery = encodeURIComponent(query);
      const searchUrl = `https://news.google.com/rss/search?q=${encodedQuery}&hl=pt-BR&gl=BR&ceid=BR:pt-419`;
      
      const response = await fetch(searchUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });

      if (!response.ok) {
        throw new Error(`Search failed: ${response.statusText}`);
      }

      const xmlData = await response.text();
      const parsedData = await parseStringPromise(xmlData);

      const items = parsedData.rss?.channel?.[0]?.item || [];
      
      return items.slice(0, 20).map((item: any): RawNewsItem => ({
        title: this.cleanHtmlTags(item.title?.[0] || ""),
        description: this.cleanHtmlTags(item.description?.[0] || ""),
        link: item.link?.[0] || "",
        pubDate: item.pubDate?.[0] || new Date().toISOString(),
        source: this.extractSourceName(item.source?.[0]?._ || item.link?.[0] || ""),
        category: "search",
        imageUrl: this.extractImageUrl(item.description?.[0] || "")
      }));
    } catch (error) {
      console.error("Error searching news:", error);
      return [];
    }
  }
}
