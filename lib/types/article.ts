/**
 * Article Types for Resources/Insights
 * Phase 6: Cinematic Reading Experience
 */

export interface Article {
  id: string;
  slug: string;

  // Multilingual content
  title_en: string;
  title_id: string;
  excerpt_en?: string;
  excerpt_id?: string;
  content_en: string;
  content_id: string;

  // Media
  cover_image_url?: string;
  cover_image_alt?: string;

  // Categorization
  category: string;
  tags: string[];

  // SEO
  meta_title_en?: string;
  meta_title_id?: string;
  meta_description_en?: string;
  meta_description_id?: string;
  keywords: string[];

  // Publishing
  status: "draft" | "published" | "archived";
  featured: boolean;
  published_at?: string;

  // Author
  author_name: string;
  author_role?: string;
  author_avatar_url?: string;

  // Stats
  read_time_minutes: number;
  view_count: number;

  // Timestamps
  created_at: string;
  updated_at: string;
}

export interface ArticleCategory {
  id: string;
  slug: string;
  name_en: string;
  name_id: string;
  description_en?: string;
  description_id?: string;
  color: string;
  icon: string;
  sort_order: number;
  created_at: string;
}

export interface ArticleWithCategory extends Article {
  categoryData?: ArticleCategory;
}

// Localized article helper type
export interface LocalizedArticle {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  content: string;
  coverImage?: string;
  coverImageAlt?: string;
  category: string;
  categoryName?: string;
  categoryColor?: string;
  tags: string[];
  metaTitle?: string;
  metaDescription?: string;
  keywords: string[];
  status: "draft" | "published" | "archived";
  featured: boolean;
  publishedAt?: string;
  authorName: string;
  authorRole?: string;
  authorAvatar?: string;
  readTime: number;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Transform database article to localized article
 */
export function localizeArticle(article: Article, locale: string): LocalizedArticle {
  const isId = locale === "id";

  return {
    id: article.id,
    slug: article.slug,
    title: isId ? article.title_id : article.title_en,
    excerpt: isId ? article.excerpt_id : article.excerpt_en,
    content: isId ? article.content_id : article.content_en,
    coverImage: article.cover_image_url,
    coverImageAlt: article.cover_image_alt,
    category: article.category,
    tags: article.tags,
    metaTitle: isId ? article.meta_title_id : article.meta_title_en,
    metaDescription: isId ? article.meta_description_id : article.meta_description_en,
    keywords: article.keywords,
    status: article.status,
    featured: article.featured,
    publishedAt: article.published_at,
    authorName: article.author_name,
    authorRole: article.author_role,
    authorAvatar: article.author_avatar_url,
    readTime: article.read_time_minutes,
    viewCount: article.view_count,
    createdAt: article.created_at,
    updatedAt: article.updated_at,
  };
}

/**
 * Transform database category to localized category
 */
export function localizeCategory(category: ArticleCategory, locale: string) {
  const isId = locale === "id";

  return {
    id: category.id,
    slug: category.slug,
    name: isId ? category.name_id : category.name_en,
    description: isId ? category.description_id : category.description_en,
    color: category.color,
    icon: category.icon,
    sortOrder: category.sort_order,
  };
}
