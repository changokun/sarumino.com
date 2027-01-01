import { solveBotCheck } from "./botCheck";

const API_KEY = import.meta.env.VITE_API_KEY;
const CONTACT_API_KEY = import.meta.env.VITE_CONTACT_API_KEY;
const API_BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/articles$/, "") || "https://game-phase.sarumino.com";
const CONTACT_ENDPOINT = "contact/sarumino:contact";

interface Article {
  title: string;
  slug: string;
  legacy_slugs: string;
  excerpt: string;
  content: string;
  published_at: string;
  updated_at: string;
  author: string;
  hero_img_url: string;
  tags: string[];
}

export interface ArticleTeaser {
  title: string;
  slug: string;
  excerpt: string;
  tags: string[];
  published_at: string;
  author: string;
}

function stripHtmlTags(html: string): string {
  return html.replace(/<[^>]*>/g, "");
}

function generateExcerpt(content: string, maxLength: number = 1000): string {
  const stripped = stripHtmlTags(content);
  if (stripped.length <= maxLength) {
    return stripped;
  }
  return stripped.substring(0, maxLength) + "...";
}

function processArticle(article: Article): ArticleTeaser {
  let excerpt = article.excerpt;
  if (!excerpt || excerpt.trim() === "") {
    excerpt = generateExcerpt(article.content);
  } else if (excerpt.length > 1000) {
    excerpt = excerpt.substring(0, 1000) + "...";
  }
  
  return {
    title: article.title,
    slug: article.slug,
    excerpt,
    tags: article.tags,
    published_at: article.published_at,
    author: article.author,
  };
}

export async function fetchArticles(): Promise<ArticleTeaser[]> {
  const response = await fetch(`${API_BASE_URL}/articles`, {
    headers: {
      "X-API-Key": API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch articles: ${response.statusText}`);
  }

  const articles: Article[] = await response.json();
  return articles.map(processArticle);
}

export async function fetchArticleBySlug(slug: string): Promise<Article> {
  const response = await fetch(`${API_BASE_URL}/articles/${slug}`, {
    headers: {
      "X-API-Key": API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch article: ${response.statusText}`);
  }

  return await response.json();
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export async function submitContactForm(data: ContactFormData, honeypot = ""): Promise<Response> {
  // Proves a real browser is asking; takes a moment. If it fails, the message
  // still goes out, and the API decides.
  const altcha = await solveBotCheck(API_BASE_URL, "contact:sarumino:contact");

  const response = await fetch(`${API_BASE_URL}/${CONTACT_ENDPOINT}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Contact-API-Key": CONTACT_API_KEY,
    },
    // hp_topic is the form's hidden field. People can't see it, so any text means
    // a program filled it in, and the API treats the message as spam.
    // JSON.stringify leaves out fields that are undefined.
    body: JSON.stringify({ ...data, altcha, hp_topic: honeypot || undefined }),
  });

  if (!response.ok) {
    // The API explains a failed bot check in words meant for the visitor.
    const body = await response.json().catch(() => null);
    if (String(body?.code).startsWith("BOT_CHECK")) throw new Error(body.message);
    throw new Error(`Failed to submit contact form: ${response.statusText}`);
  }

  return response;
}
