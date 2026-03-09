export interface AuthorProfileLink {
  label: string;
  url: string;
}

export interface SiteAuthor {
  slug: string;
  name: string;
  role: string;
  shortBio: string;
  longBio: string;
  expertise: readonly string[];
  focusAreas: readonly string[];
  editorialPrinciples: readonly string[];
  profileLinks: readonly AuthorProfileLink[];
}

export const sinanCanAuthor: SiteAuthor = {
  slug: "sinan-can",
  name: "Sinan Can",
  role: "Seyahat rehberi yazarı",
  shortBio:
    "Havalimanı ulaşımı, rota planlama ve karar rehberi odaklı seyahat içerikleri üreten Rotamio yazarı.",
  longBio:
    "Sinan Can, Rotamio’da özellikle havalimanından merkeze ulaşım, ilk varış planı, rota sürtünmesi ve karar rehberi mantığında içerik üreten yazardır. İçeriklerinde uzun gezi anlatısı yerine, kullanıcının ilk 30 dakikadaki gerçek karar yükünü azaltan net seçim çerçeveleri kurar.",
  expertise: ["airport-to-center guides", "city arrival planning", "travel decision guides"],
  focusAreas: ["Havalimanı ulaşımı", "İlk varış planı", "Bütçe ve sürtünme analizi", "Utility-first şehir rehberleri"],
  editorialPrinciples: [
    "Resmî kaynağa dayanmayan oynak bilgiye kesinlik atfetmemek",
    "En ucuz seçeneği değil, en doğru senaryoyu öne çıkarmak",
    "Affiliate yerleşimini editoryal karardan ayrı tutmak",
  ],
  profileLinks: [],
};

export const authorDirectory: readonly SiteAuthor[] = [sinanCanAuthor];

export function getAuthorBySlug(slug: string) {
  return authorDirectory.find((author) => author.slug === slug);
}
