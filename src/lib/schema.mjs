// JSON-LD üreticileri. Yalnız sayfada gerçekten görünen bilgiler kullanılır.
import { site } from '../site.config.mjs';
import { KREAFIK } from './kreafik.mjs';

const ctx = 'https://schema.org';
const abs = (p) => (p === '/' ? `${site.origin}/` : `${site.origin}${p}`);
export const ORG_ID = `${site.origin}/#cihanduran`;
export const PERSON_ID = `${site.origin}/#person`;

// Sayfada tanımlı olmayan bir @id'ye yalnız bağlantı vermek Google'da "adsız creator" sayılır: kişi her yerde adıyla yazılır.
const creator = { '@type': 'Person', '@id': PERSON_ID, name: site.name, url: abs('/') };
export const IMAGE_LICENSE_PATH = '/gorsel-kullanim';
/** Search Console "Görüntü meta verileri": creator, creditText, copyrightNotice, license, acquireLicensePage. */
export const imageRights = () => ({
  creator,
  creditText: site.name,
  copyrightNotice: `© ${site.name}`,
  license: abs(IMAGE_LICENSE_PATH),
  acquireLicensePage: abs('/iletisim'),
});

const address = { '@type': 'PostalAddress', addressLocality: site.locality, addressRegion: site.region, addressCountry: site.country };
const areaServed = [
  { '@type': 'City', name: 'Bodrum' },
  { '@type': 'AdministrativeArea', name: 'Muğla' },
];

// Başka sayfadaki düğüme yalnız @id ile bağlanmak Google'da "geçersiz nesne türü" hatası verir; tür ve ad hep yazılır.
const orgRef = { '@type': 'ProfessionalService', '@id': ORG_ID, name: site.name, url: abs('/') };
const person = () => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: site.name,
  url: abs('/'),
  jobTitle: 'Kurucu',
  address,
  // Kimlik kreafik.com'daki şemayla aynı (@id değişmez).
  worksFor: { '@type': 'Organization', '@id': KREAFIK.orgId, name: KREAFIK.name, url: KREAFIK.home, sameAs: KREAFIK.social },
  sameAs: [...site.social, site.github, KREAFIK.about],
});

/** @param {{ name: string, path?: string }[]} items */
export function buildBreadcrumb(items) {
  return {
    '@context': ctx,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      ...(it.path && { item: abs(it.path) }),
    })),
  };
}

export function buildHomeSchema() {
  return [
    {
      '@context': ctx,
      '@type': 'ProfessionalService',
      '@id': ORG_ID,
      name: site.name,
      url: abs('/'),
      image: `${site.origin}/og-default.png`,
      // Bilgi paneli logosu: damla simgesi (Logo.astro), beyaz zeminde siyah, kare; Google en az 112×112 ister.
      logo: { '@type': 'ImageObject', url: abs(site.logo), contentUrl: abs(site.logo), width: 512, height: 512, ...imageRights() },
      telephone: site.phone.replace(/\s/g, ''),
      ...(site.email && { email: site.email }),
      address,
      geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
      areaServed,
      founder: { '@type': 'Person', '@id': PERSON_ID, name: site.name },
      sameAs: [...site.social, site.github],
    },
    { '@context': ctx, ...person() },
    {
      '@context': ctx,
      '@type': 'WebSite',
      url: abs('/'),
      name: site.name,
      inLanguage: 'tr-TR',
      publisher: orgRef,
    },
  ];
}

/** @param {{ id: string, data: any }} entry */
export function buildServiceSchema(entry) {
  const d = entry.data;
  const path = `/${entry.id}`;
  return [
    {
      '@context': ctx,
      '@type': 'Service',
      name: d.title,
      serviceType: d.name,
      description: d.description,
      url: abs(path),
      provider: orgRef,
      areaServed: d.workCategory === 'yazilim' ? { '@type': 'Country', name: 'Türkiye' } : areaServed,
    },
    buildBreadcrumb([{ name: 'Ana sayfa', path: '/' }, { name: d.name, path }]),
    {
      '@context': ctx,
      '@type': 'FAQPage',
      mainEntity: d.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
}

/** @param {{ id: string, data: any }} entry @param {string} [image] */
export function buildProjectSchema(entry, image) {
  const d = entry.data;
  const path = `/isler/${entry.id}`;
  return [
    {
      '@context': ctx,
      '@type': 'CreativeWork',
      name: `${d.name} web sitesi`,
      description: d.summary,
      url: abs(path),
      ...(d.year && { dateCreated: String(d.year) }),
      creator,
      ...(image && { image: new URL(image, site.origin).href }),
      inLanguage: d.languages,
      about: { '@type': 'Organization', name: d.name, ...(d.url && { url: d.url }) },
    },
    buildBreadcrumb([{ name: 'Ana sayfa', path: '/' }, { name: 'İşler', path: '/isler' }, { name: d.name, path }]),
  ];
}

/** Basit sayfalar (işler listesi, hakkımda, iletişim). */
export function buildPageSchema(type, name, path) {
  return [
    {
      '@context': ctx,
      '@type': type,
      name,
      url: abs(path),
      ...(type === 'ProfilePage' ? { mainEntity: person() } : { about: orgRef }),
    },
    buildBreadcrumb([{ name: 'Ana sayfa', path: '/' }, { name, path }]),
  ];
}

/**
 * İş sayfası (site, çekim ya da ikisi). Çekim varsa ImageGallery de eklenir.
 * @param {{ slug: string, name: string, kind: string, summary?: string, groups: {label: string}[], site?: any, shoot?: any }} work
 * @param {string | undefined} image mutlak ya da kök göreli kapak adresi
 * @param {string[]} [photoUrls] galeri görselleri (mutlak)
 * @param {{ label: string, path: string }} [category] breadcrumb'daki kategori sayfası
 */
export function buildWorkSchema(work, image, photoUrls = [], category) {
  const path = `/isler/${work.slug}`;
  const d = work.site?.data;
  const what = work.kind === 'site' ? 'web sitesi' : work.kind === 'shoot' ? 'fotoğraf ve video çekimi' : 'çekim ve web sitesi';
  const blocks = [
    {
      '@context': ctx,
      '@type': 'CreativeWork',
      name: `${work.name} ${what}`,
      ...(work.summary && { description: work.summary }),
      url: abs(path),
      creator,
      genre: work.groups.map((g) => g.label).join(', '),
      ...(image && { image: new URL(image, site.origin).href }),
      ...(d?.year && { dateCreated: String(d.year) }),
      ...(d?.languages && { inLanguage: d.languages }),
      about: { '@type': 'Organization', name: work.name, ...(d?.url && { url: d.url }) },
    },
    buildBreadcrumb([
      { name: 'Ana sayfa', path: '/' },
      { name: 'Projeler', path: '/isler' },
      ...(category ? [{ name: category.label, path: category.path }] : []),
      { name: work.name, path },
    ]),
  ];
  if (photoUrls.length) {
    blocks.push({
      '@context': ctx,
      '@type': 'ImageGallery',
      name: `${work.name} galerisi`,
      url: abs(path),
      creator,
      image: photoUrls.slice(0, 20).map((u) => ({ '@type': 'ImageObject', contentUrl: u, url: u, ...imageRights() })),
    });
  }
  return blocks;
}

/**
 * Kategori sayfası (/isler/<kategori>): CollectionPage + projelerin ItemList'i + breadcrumb.
 * @param {{ label: string, path: string }} category
 * @param {string} name sayfa başlığı (h1)
 * @param {string} description
 * @param {{ name: string, slug: string }[]} items
 */
export function buildCategorySchema(category, name, description, items) {
  return [
    {
      '@context': ctx,
      '@type': 'CollectionPage',
      name,
      description,
      url: abs(category.path),
      about: orgRef,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: items.length,
        itemListElement: items.map((w, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/isler/${w.slug}`), name: w.name })),
      },
    },
    buildBreadcrumb([{ name: 'Ana sayfa', path: '/' }, { name: 'Projeler', path: '/isler' }, { name: category.label, path: category.path }]),
  ];
}
