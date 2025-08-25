import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key" 
});

export interface RewrittenContent {
  title: string;
  content: string;
  summary: string;
  category: string;
  tags: string[];
}

export class AIService {
  async rewriteArticle(originalTitle: string, originalContent: string, sourceUrl: string): Promise<RewrittenContent> {
    try {
      const prompt = `
Você é um jornalista profissional especializado em reescrever notícias. Sua tarefa é reescrever completamente o conteúdo fornecido, mantendo os fatos principais, mas usando suas próprias palavras e estrutura.

IMPORTANTE:
- Reescreva completamente o título e conteúdo
- Mantenha todos os fatos importantes
- Use linguagem jornalística profissional
- Mantenha o tom neutro e informativo
- Não adicione informações que não estejam no texto original
- Cite que o conteúdo foi "adaptado de fontes confiáveis"

Título original: ${originalTitle}
Conteúdo original: ${originalContent}
Fonte: ${sourceUrl}

Responda APENAS em formato JSON com esta estrutura:
{
  "title": "título reescrito",
  "content": "conteúdo completamente reescrito em 3-4 parágrafos",
  "summary": "resumo em 2-3 frases",
  "category": "uma das categorias: tecnologia, negócios, ciência, esportes, mundo, geral",
  "tags": ["array", "de", "tags", "relevantes"]
}
`;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: "Você é um jornalista profissional que reescreve notícias mantendo a veracidade dos fatos."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 1500,
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      
      // Validate required fields
      if (!result.title || !result.content || !result.summary || !result.category) {
        throw new Error("AI response missing required fields");
      }

      return {
        title: result.title,
        content: result.content,
        summary: result.summary,
        category: result.category,
        tags: result.tags || []
      };

    } catch (error) {
      console.error("Error rewriting article:", error);
      throw new Error("Failed to rewrite article with AI");
    }
  }

  async categorizeContent(title: string, content: string): Promise<string> {
    try {
      const prompt = `
Categorize este conteúdo em uma das seguintes categorias: tecnologia, negócios, ciência, esportes, mundo, geral.

Título: ${title}
Conteúdo: ${content.substring(0, 500)}

Responda APENAS com uma palavra representando a categoria.
`;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 10,
      });

      const category = response.choices[0].message.content?.toLowerCase().trim() || "geral";
      
      const validCategories = ["tecnologia", "negócios", "ciência", "esportes", "mundo", "geral"];
      return validCategories.includes(category) ? category : "geral";

    } catch (error) {
      console.error("Error categorizing content:", error);
      return "geral";
    }
  }

  async generateTags(title: string, content: string): Promise<string[]> {
    try {
      const prompt = `
Gere 5-8 tags relevantes para este conteúdo jornalístico em português.

Título: ${title}
Conteúdo: ${content.substring(0, 500)}

Responda em formato JSON: {"tags": ["tag1", "tag2", "tag3"]}
`;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.5,
        max_tokens: 200,
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      return result.tags || [];

    } catch (error) {
      console.error("Error generating tags:", error);
      return [];
    }
  }
}
