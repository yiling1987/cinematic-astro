/**
 * Generate related prompts at build time
 *
 * Rules:
 * - Source: frontmatter tags + category
 * - Same category priority
 * - Rank by shared tag overlap count
 * - Max 4 related prompts per prompt
 * - No duplicates
 * - No self-reference
 *
 * Note: slug is derived from filename (Astro convention), not frontmatter
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CONTENT_DIR = path.join(__dirname, '../src/content/prompts');
const OUTPUT_FILE = path.join(__dirname, '../src/generated/related.json');

interface PromptFrontmatter {
  title: string;
  category: string;
  tags: string[];
}

interface PromptFile {
  slug: string;
  title: string;
  category: string;
  tags: string[];
}

function parseFrontmatter(content: string): Partial<PromptFrontmatter> {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};

  const frontmatter: Record<string, string | string[]> = {};
  const lines = match[1].split('\n');

  let currentKey = '';
  let currentValue: string | string[] = '';
  let isArray = false;

  for (const line of lines) {
    const keyMatch = line.match(/^(\w+):/);
    if (keyMatch) {
      if (currentKey && (typeof currentValue === 'string' || Array.isArray(currentValue))) {
        frontmatter[currentKey] = currentValue;
      }
      currentKey = keyMatch[1];
      const afterColon = line.substring(line.indexOf(':') + 1).trim();

      if (afterColon === '') {
        isArray = false;
        currentValue = '';
        continue;
      }

      if (afterColon.startsWith('[')) {
        isArray = true;
        const arrContent = afterColon.slice(1, -1);
        currentValue = arrContent ? arrContent.split(',').map(s => s.trim().replace(/['"]/g, '')) : [];
      } else {
        currentValue = afterColon.replace(/['"]/g, '');
      }
    } else if (isArray && line.trim().startsWith('-')) {
      const item = line.trim().substring(1).trim().replace(/['"]/g, '');
      if (Array.isArray(currentValue)) {
        currentValue.push(item);
      }
    }
  }

  if (currentKey) {
    if (Array.isArray(currentValue)) {
      frontmatter[currentKey] = currentValue;
    } else if (typeof currentValue === 'string') {
      frontmatter[currentKey] = currentValue.trim();
    }
  }

  return frontmatter as Partial<PromptFrontmatter>;
}

function getSharedTagCount(prompt1: PromptFile, prompt2: PromptFile): number {
  const tags1 = new Set(prompt1.tags);
  const tags2 = new Set(prompt2.tags);
  let count = 0;
  tags1.forEach(tag => {
    if (tags2.has(tag)) count++;
  });
  return count;
}

function generateRelated(prompts: PromptFile[]): Record<string, string[]> {
  const related: Record<string, string[]> = {};

  for (const prompt of prompts) {
    const others = prompts
      .filter(p => p.slug !== prompt.slug)
      .map(p => ({
        slug: p.slug,
        categoryMatch: p.category === prompt.category,
        sharedTags: getSharedTagCount(prompt, p),
        score: (p.category === prompt.category ? 10 : 0) + getSharedTagCount(prompt, p),
      }))
      .filter(p => p.sharedTags > 0 || p.categoryMatch)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(p => p.slug);

    related[prompt.slug] = others;
  }

  return related;
}

function main() {
  const files = fs.readdirSync(CONTENT_DIR).filter(f => f.endsWith('.mdx'));

  console.log('Files found:', files);

  const prompts: PromptFile[] = [];

  for (const file of files) {
    const filePath = path.join(CONTENT_DIR, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    const frontmatter = parseFrontmatter(content);

    // Derive slug from filename (Astro convention)
    const slug = path.basename(file, path.extname(file));

    console.log(`Processing ${slug}:`, { hasCategory: !!frontmatter.category, hasTags: !!frontmatter.tags, category: frontmatter.category, tags: frontmatter.tags });

    if (slug && frontmatter.category && frontmatter.tags) {
      prompts.push({
        slug,
        title: frontmatter.title || slug,
        category: frontmatter.category,
        tags: frontmatter.tags,
      });
    }
  }

  const related = generateRelated(prompts);

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(related, null, 2));
  console.log(`Generated related prompts for ${prompts.length} prompts`);
  console.log(`Output: ${OUTPUT_FILE}`);
}

main();
