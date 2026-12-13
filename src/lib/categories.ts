// Proje kategorisi sayfaları (/isler/<kategori>): iş grupları + src/content/kategoriler metinleri.
import { getCollection, type CollectionEntry } from 'astro:content';
import { getAllWork, workGroups, type Work } from './work';

export interface Category {
  slug: string;
  /** Filtre ve breadcrumb adı (ör. "Oteller") */
  label: string;
  path: string;
  count: number;
  items: Work[];
  entry: CollectionEntry<'kategoriler'>;
}

/** Metindeki {count} yer tutucusunu proje sayısıyla değiştirir. */
export const fillCount = (text: string, count: number) => text.replaceAll('{count}', String(count));

export const categoryPath = (slug: string) => `/isler/${slug}`;

let cache: Category[] | undefined;
export async function getCategories(): Promise<Category[]> {
  if (cache) return cache;
  const all = await getAllWork();
  const entries = new Map((await getCollection('kategoriler')).map((e) => [e.id, e]));
  const cats = workGroups(all).map((g) => {
    const entry = entries.get(g.slug);
    if (!entry) throw new Error(`Kategori metni yok: src/content/kategoriler/${g.slug}.md`);
    return {
      slug: g.slug,
      label: g.label,
      path: categoryPath(g.slug),
      count: g.count,
      items: all.filter((w) => w.groups.some((x) => x.slug === g.slug)),
      entry,
    };
  });
  cache = cats.sort((a, b) => a.entry.data.order - b.entry.data.order);
  return cache;
}

/** İşin ana kategorisi (ilk grubu): çekim + site işlerinde çekim kategorisi. */
export async function primaryCategory(w: Work): Promise<Category> {
  const cats = await getCategories();
  return cats.find((c) => c.slug === w.groups[0].slug)!;
}
