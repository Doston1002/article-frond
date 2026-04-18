// Mock data for the platform until Supabase is connected

export interface Author {
  id: string;
  name: string;
  affiliation: string;
}

export interface Article {
  id: string;
  title: string;
  abstract: string;
  keywords: string[];
  doi: string;
  pdfUrl: string;
  collectionId: string;
  authors: Author[];
  publishedAt: string;
  views: number;
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  articleCount: number;
  coverImage?: string;
}

export const mockAuthors: Author[] = [
  { id: '1', name: 'Dr. Jasur Alimov', affiliation: 'Toshkent Davlat Universiteti' },
  { id: '2', name: 'Prof. Dilnoza Karimova', affiliation: 'O\'zbekiston Milliy Universiteti' },
  { id: '3', name: 'Dr. Akmal Rahimov', affiliation: 'Samarqand Davlat Universiteti' },
  { id: '4', name: 'Dr. Nodira Toshmatova', affiliation: 'Buxoro Davlat Universiteti' },
  { id: '5', name: 'Prof. Sherzod Nurmatov', affiliation: 'Andijon Davlat Universiteti' },
];

export const mockCollections: Collection[] = [
  {
    id: '1',
    title: 'Zamonaviy Texnologiyalar va Innovatsiyalar',
    description: 'Sun\'iy intellekt, mashinali o\'rganish va zamonaviy dasturlash texnologiyalari bo\'yicha ilmiy tadqiqotlar to\'plami',
    category: 'Texnologiya',
    publishedAt: '2026-03-15',
    articleCount: 8,
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop',
  },
  {
    id: '2',
    title: 'Tibbiyot va Sog\'liqni Saqlash',
    description: 'Zamonaviy tibbiyot, jarrohlik, farmakologiya va sog\'liqni saqlash tizimini rivojlantirish bo\'yicha maqolalar',
    category: 'Tibbiyot',
    publishedAt: '2026-02-20',
    articleCount: 12,
    coverImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
  },
  {
    id: '3',
    title: 'Iqtisodiyot va Biznes',
    description: 'Raqamli iqtisod, moliya bozorlari, biznesni boshqarish va tadbirkorlik masalalari',
    category: 'Iqtisodiyot',
    publishedAt: '2026-01-10',
    articleCount: 6,
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
  },
  {
    id: '4',
    title: 'Ta\'lim va Pedagogika',
    description: 'Zamonaviy ta\'lim metodlari, raqamli ta\'lim, pedagogik innovatsiyalar',
    category: 'Ta\'lim',
    publishedAt: '2026-02-05',
    articleCount: 10,
    coverImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop',
  },
];

export const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Sun\'iy Intellekt Asosida Tibbiy Diagnostika Tizimini Yaratish',
    abstract: 'Ushbu maqolada zamonaviy sun\'iy intellekt algoritmlari yordamida tibbiy diagnostika tizimini ishlab chiqish jarayoni tahlil qilingan. Chuqur o\'rganish va neyron tarmoqlar asosida bemor holatini erta bosqichda aniqlash imkoniyatlari o\'rganilgan.',
    keywords: ['sun\'iy intellekt', 'tibbiy diagnostika', 'mashina o\'rganish', 'neyron tarmoqlar'],
    doi: '10.12345/uzjst.2026.001',
    pdfUrl: '/sample.pdf',
    collectionId: '1',
    authors: [mockAuthors[0], mockAuthors[1]],
    publishedAt: '2026-03-15',
    views: 245,
  },
  {
    id: '2',
    title: 'Blockchain Texnologiyasining Moliya Sektoridagi Qo\'llanilishi',
    abstract: 'Maqolada blockchain texnologiyasining moliya institutlarida qo\'llanilishi, uning afzalliklari va kamchiliklari tahlil qilingan. Smart-kontraktlar va markazlashtirilmagan moliya (DeFi) tizimlarining istiqbollari ko\'rib chiqilgan.',
    keywords: ['blockchain', 'kriptovalyuta', 'DeFi', 'smart-kontraktlar', 'moliya'],
    doi: '10.12345/uzjst.2026.002',
    pdfUrl: '/sample.pdf',
    collectionId: '3',
    authors: [mockAuthors[2]],
    publishedAt: '2026-03-10',
    views: 189,
  },
  {
    id: '3',
    title: 'Raqamli Ta\'lim Platformalari: Samaradorlik Tahlili',
    abstract: 'Zamonaviy raqamli ta\'lim platformalarining o\'quvchilar o\'zlashtirishiga ta\'siri tadqiq qilingan. COVID-19 pandemiyasi davrida onlayn ta\'limga o\'tish tajribasi va natijalar tahlil etilgan.',
    keywords: ['raqamli ta\'lim', 'onlayn ta\'lim', 'e-learning', 'pedagogika'],
    doi: '10.12345/uzjst.2026.003',
    pdfUrl: '/sample.pdf',
    collectionId: '4',
    authors: [mockAuthors[3], mockAuthors[4]],
    publishedAt: '2026-02-28',
    views: 321,
  },
  {
    id: '4',
    title: 'O\'zbekistonda Raqamli Iqtisodiyotni Rivojlantirish Istiqbollari',
    abstract: 'Maqolada O\'zbekiston Respublikasida raqamli iqtisodiyotni rivojlantirish yo\'nalishlari, mavjud muammolar va ularni yechish yo\'llari tahlil qilingan. Davlat siyosati va strategik rejalar ko\'rib chiqilgan.',
    keywords: ['raqamli iqtisod', 'O\'zbekiston', 'innovatsiya', 'IT-sektor'],
    doi: '10.12345/uzjst.2026.004',
    pdfUrl: '/sample.pdf',
    collectionId: '3',
    authors: [mockAuthors[1], mockAuthors[2]],
    publishedAt: '2026-02-15',
    views: 412,
  },
  {
    id: '5',
    title: 'Kvant Kompyuterlari: Texnologiya va Qo\'llanish Sohalari',
    abstract: 'Kvant hisoblash texnologiyalarining asoslari, joriy holati va kelajakdagi qo\'llanish sohalari tahlil qilingan. Klassik kompyuterlarga nisbatan afzalliklari va texnik qiyinchiliklar ko\'rib chiqilgan.',
    keywords: ['kvant kompyuter', 'kvant hisoblash', 'superpositsiya', 'chalkashlik'],
    doi: '10.12345/uzjst.2026.005',
    pdfUrl: '/sample.pdf',
    collectionId: '1',
    authors: [mockAuthors[0]],
    publishedAt: '2026-02-01',
    views: 567,
  },
  {
    id: '6',
    title: 'Genli Muhandislik va CRISPR Texnologiyasi',
    abstract: 'CRISPR-Cas9 texnologiyasi yordamida genli muhandislikning imkoniyatlari va tibbiyotda qo\'llanilishi. Nasliy kasalliklarni davolash va genetik muammolarni hal qilish yo\'llari tahlil qilingan.',
    keywords: ['CRISPR', 'genli muhandislik', 'biotexnologiya', 'DNK'],
    doi: '10.12345/uzjst.2026.006',
    pdfUrl: '/sample.pdf',
    collectionId: '2',
    authors: [mockAuthors[3]],
    publishedAt: '2026-01-20',
    views: 298,
  },
  {
    id: '7',
    title: 'Start-up Ekotizimini Rivojlantirish: O\'zbekiston Tajribasi',
    abstract: 'O\'zbekistonda start-up ekotizimini yaratish va rivojlantirish tajribasi o\'rganilgan. Investitsiya muhiti, texnopark va inkubatorlar faoliyati tahlil qilingan.',
    keywords: ['start-up', 'tadbirkorlik', 'innovatsiya', 'investitsiya', 'texnopark'],
    doi: '10.12345/uzjst.2026.007',
    pdfUrl: '/sample.pdf',
    collectionId: '3',
    authors: [mockAuthors[4], mockAuthors[0]],
    publishedAt: '2026-01-15',
    views: 178,
  },
  {
    id: '8',
    title: 'IoT Texnologiyalari va Aqlli Shahar Tizimi',
    abstract: 'Internet of Things (IoT) texnologiyalarining aqlli shaharlarni qurish va boshqarishda qo\'llanilishi. Sensor tarmoqlar, big data va real vaqtda monitoring tizimlari tahlil qilingan.',
    keywords: ['IoT', 'aqlli shahar', 'sensor', 'big data', 'monitoring'],
    doi: '10.12345/uzjst.2026.008',
    pdfUrl: '/sample.pdf',
    collectionId: '1',
    authors: [mockAuthors[2], mockAuthors[3]],
    publishedAt: '2026-01-05',
    views: 234,
  },
];

// Helper functions
export const getCollectionById = (id: string): Collection | undefined => {
  return mockCollections.find(c => c.id === id);
};

export const getArticlesByCollectionId = (collectionId: string): Article[] => {
  return mockArticles.filter(a => a.collectionId === collectionId);
};

export const getArticleById = (id: string): Article | undefined => {
  return mockArticles.find(a => a.id === id);
};

export const searchArticles = (query: string): Article[] => {
  const lowerQuery = query.toLowerCase();
  return mockArticles.filter(article =>
    article.title.toLowerCase().includes(lowerQuery) ||
    article.abstract.toLowerCase().includes(lowerQuery) ||
    article.keywords.some(k => k.toLowerCase().includes(lowerQuery)) ||
    article.authors.some(a => a.name.toLowerCase().includes(lowerQuery))
  );
};

export const getPopularArticles = (limit: number = 3): Article[] => {
  return [...mockArticles].sort((a, b) => b.views - a.views).slice(0, limit);
};

export const getRecentArticles = (limit: number = 6): Article[] => {
  return [...mockArticles].sort((a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  ).slice(0, limit);
};
