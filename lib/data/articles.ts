export type ArticleCategory =
  | "industry-insights"
  | "guides"
  | "company-news"
  | "sustainability"
  | "technology";

export interface Article {
  slug: string;
  category: ArticleCategory;
  iconName: string; // Lucide icon name
  publishedAt: string;
  readTime: number; // in minutes
  featured?: boolean;
  image?: string;
  dictionaryKey: string;
}

export interface ArticleCategoryInfo {
  id: ArticleCategory;
  labelKey: string;
  iconName: string;
}

export const articleCategories: ArticleCategoryInfo[] = [
  { id: "industry-insights", labelKey: "industryInsights", iconName: "TrendingUp" },
  { id: "guides", labelKey: "guides", iconName: "Package" },
  { id: "company-news", labelKey: "companyNews", iconName: "Globe" },
  { id: "sustainability", labelKey: "sustainability", iconName: "Leaf" },
  { id: "technology", labelKey: "technology", iconName: "BarChart3" },
];

export const articles: Article[] = [
  {
    slug: "indonesia-logistics-trends-2025",
    category: "industry-insights",
    iconName: "TrendingUp",
    publishedAt: "2025-01-15",
    readTime: 8,
    featured: true,
    image: "/images/articles/logistics-trends.jpg",
    dictionaryKey: "logisticsTrends2025",
  },
  {
    slug: "choosing-right-freight-forwarder",
    category: "guides",
    iconName: "Truck",
    publishedAt: "2025-01-10",
    readTime: 6,
    featured: true,
    image: "/images/articles/freight-forwarder.jpg",
    dictionaryKey: "choosingFreightForwarder",
  },
  {
    slug: "cold-chain-logistics-best-practices",
    category: "guides",
    iconName: "Shield",
    publishedAt: "2025-01-05",
    readTime: 10,
    image: "/images/articles/cold-chain.jpg",
    dictionaryKey: "coldChainBestPractices",
  },
  {
    slug: "ugc-expands-to-makassar",
    category: "company-news",
    iconName: "Globe",
    publishedAt: "2024-12-20",
    readTime: 4,
    image: "/images/articles/makassar-expansion.jpg",
    dictionaryKey: "makassarExpansion",
  },
  {
    slug: "reducing-supply-chain-carbon-footprint",
    category: "sustainability",
    iconName: "Leaf",
    publishedAt: "2024-12-15",
    readTime: 7,
    image: "/images/articles/sustainability.jpg",
    dictionaryKey: "carbonFootprint",
  },
  {
    slug: "customs-clearance-guide-indonesia",
    category: "guides",
    iconName: "Package",
    publishedAt: "2024-12-10",
    readTime: 12,
    image: "/images/articles/customs.jpg",
    dictionaryKey: "customsClearanceGuide",
  },
  {
    slug: "warehouse-automation-trends",
    category: "technology",
    iconName: "BarChart3",
    publishedAt: "2024-12-05",
    readTime: 9,
    image: "/images/articles/automation.jpg",
    dictionaryKey: "warehouseAutomation",
  },
  {
    slug: "last-mile-delivery-optimization",
    category: "guides",
    iconName: "Clock",
    publishedAt: "2024-11-30",
    readTime: 5,
    image: "/images/articles/last-mile.jpg",
    dictionaryKey: "lastMileOptimization",
  },
];

export function getArticlesByCategory(category?: ArticleCategory): Article[] {
  if (!category) return articles;
  return articles.filter((article) => article.category === category);
}

export function getFeaturedArticles(): Article[] {
  return articles.filter((article) => article.featured);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
