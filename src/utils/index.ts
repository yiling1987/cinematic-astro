import type { PromptEntry, Category, RelatedPrompt } from '../types';

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '...';
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'automotive': 'bg-orange-500/10 text-orange-500',
    'cinematic': 'bg-red-500/10 text-red-500',
    'product-ads': 'bg-blue-500/10 text-blue-500',
    'portraits': 'bg-rose-500/10 text-rose-500',
    'landscapes': 'bg-emerald-500/10 text-emerald-500',
    'sci-fi': 'bg-cyan-500/10 text-cyan-500',
    'fantasy': 'bg-purple-500/10 text-purple-500',
    'noir': 'bg-slate-500/10 text-slate-400',
    'anime': 'bg-pink-500/10 text-pink-500',
  };
  return colors[category.toLowerCase()] || 'bg-gray-500/10 text-gray-400';
}

export function getRelatedPrompts(
  currentSlug: string,
  category: string,
  allPrompts: PromptEntry[],
  limit = 3
): RelatedPrompt[] {
  return allPrompts
    .filter(p => p.slug !== currentSlug)
    .filter(p => p.data.category === category || p.data.tags.some((tag: string) =>
      allPrompts.find(ap => ap.slug === currentSlug)?.data.tags.includes(tag)
    ))
    .slice(0, limit)
    .map(p => ({
      title: p.data.title,
      slug: p.slug,
      coverImage: p.data.coverImage,
      category: p.data.category,
    }));
}

export function getAllCategories(prompts: PromptEntry[]): Category[] {
  const categoryMap = new Map<string, number>();

  prompts.forEach(p => {
    const cat = p.data.category;
    categoryMap.set(cat, (categoryMap.get(cat) || 0) + 1);
  });

  const categoryNames: Record<string, string> = {
    'automotive': 'Automotive',
    'cinematic': 'Cinematic',
    'product-ads': 'Product Ads',
    'portraits': 'Portraits',
    'landscapes': 'Landscapes',
    'sci-fi': 'Sci-Fi',
    'fantasy': 'Fantasy',
    'noir': 'Film Noir',
    'anime': 'Anime',
  };

  const categoryDescriptions: Record<string, string> = {
    'automotive': 'Stunning automotive photography and vehicle showcases',
    'cinematic': 'Cinematic visuals with dramatic lighting and storytelling',
    'product-ads': 'Professional product advertisement imagery',
    'portraits': 'Cinematic portrait photography with dramatic lighting',
    'landscapes': 'Epic landscape compositions and atmospheric scenes',
    'sci-fi': 'Futuristic and sci-fi visual narratives',
    'fantasy': 'Magical and fantasy world visuals',
    'noir': 'Film noir aesthetics and detective vibes',
    'anime': 'Anime and illustration style visuals',
  };

  return Array.from(categoryMap.entries()).map(([slug, count]) => ({
    name: categoryNames[slug] || slug,
    slug,
    description: categoryDescriptions[slug] || '',
    count,
  }));
}
