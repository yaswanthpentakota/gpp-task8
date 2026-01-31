import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const docsDirectory = path.join(process.cwd(), '_docs');

export interface DocContent {
  title: string;
  description: string;
  content: string;
  slug: string;
  version: string;
  locale: string;
}

export function getDocBySlug(version: string, locale: string, slug: string): DocContent | null {
  try {
    const fullPath = path.join(docsDirectory, version, locale, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      title: data.title || '',
      description: data.description || '',
      content,
      slug,
      version,
      locale,
    };
  } catch (e) {
    return null;
  }
}

export function getAllDocs(version: string, locale: string) {
  const versionPath = path.join(docsDirectory, version, locale);
  if (!fs.existsSync(versionPath)) return [];
  
  const files = fs.readdirSync(versionPath);
  return files.map(file => {
    const slug = file.replace(/\.md$/, '');
    return getDocBySlug(version, locale, slug);
  }).filter(doc => doc !== null) as DocContent[];
}

export function getVersions() {
  return fs.readdirSync(docsDirectory);
}

export function getLocales() {
  return ['en', 'es', 'fr', 'de'];
}
