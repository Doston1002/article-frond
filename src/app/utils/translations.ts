export type Language = 'uz' | 'ru' | 'en';

export interface Translations {
  // Header
  home: string;
  collections: string;
  forAuthors: string;
  publicationEthics: string;
  admin: string;
  search: string;

  // Hero section
  heroTitle: string;
  heroSubtitle: string;
  platformName: string;

  // Stats
  statsCollections: string;
  statsArticles: string;
  statsAuthors: string;
  statsDOI: string;

  // Sections
  popularArticles: string;
  latestArticles: string;
  viewAll: string;
  allCollections: string;

  // Article
  views: string;
  abstract: string;
  keywords: string;
  authors: string;
  citation: string;
  statistics: string;
  downloads: string;
  citations: string;
  copyDOI: string;
  share: string;
  downloadPDF: string;
  publishedOn: string;
  articlesCount: string;

  // Search
  searchPlaceholder: string;
  searchResults: string;
  noResults: string;
  startSearching: string;
  searchDescription: string;

  // Collection
  backToCollections: string;
  backToCollection: string;
  backToHome: string;
  notFound: string;
  collectionNotFound: string;
  articleNotFound: string;
  noArticles: string;
  noArticlesDescription: string;

  // Admin
  adminPanel: string;
  adminDescription: string;
  overview: string;
  manageCollections: string;
  manageArticles: string;
  totalCollections: string;
  totalArticles: string;
  totalAuthors: string;
  newCollection: string;
  newArticle: string;
  createCollection: string;
  addArticle: string;
  name: string;
  description: string;
  category: string;
  title: string;
  keywords_: string;
  save: string;
  cancel: string;
  edit: string;
  delete: string;

  // Login
  login: string;
  password: string;
  loginButton: string;
  loginTitle: string;
  loginDescription: string;
  loginError: string;
  logout: string;

  // CTA
  publishArticle: string;
  publishDescription: string;
  getStarted: string;

  // Footer
  footerDescription: string;
  quickLinks: string;
  contact: string;
  copyright: string;

  // Messages
  copied: string;
  shareComingSoon: string;
  demoNote: string;
  supabaseNote: string;
  requiredFeatures: string;

  // Publication Ethics
  ethicsTitle: string;
  ethicsSection1Title: string;
  ethicsSection1Desc: string;
  ethicsPoint1Title: string;
  ethicsPoint1Desc: string;
  ethicsPoint2Title: string;
  ethicsPoint2Desc: string;
  ethicsPoint3Title: string;
  ethicsPoint3Desc: string;
  ethicsPoint4Title: string;
  ethicsPoint4Desc: string;
  ethicsSection2Title: string;
  ethicsSection2Desc: string;
  ethicsPoint5Title: string;
  ethicsPoint5Desc: string;
  ethicsPoint6Title: string;
  ethicsPoint6Desc: string;
  ethicsPoint7Title: string;
  ethicsPoint7Desc: string;
}

export const translations: Record<Language, Translations> = {
  uz: {
    home: 'Bosh sahifa',
    collections: 'To\'plamlar',
    forAuthors: 'Mualliflar uchun',
    publicationEthics: 'Nashr etika',
    admin: 'Admin',
    search: 'Qidiruv',

    heroTitle: 'Ilmiy bilimlarni kashf eting',
    heroSubtitle: 'O\'zbekiston olimlari tomonidan nashr etilgan eng so\'nggi ilmiy tadqiqotlar va maqolalarni o\'rganing',
    platformName: 'O\'zbekiston Ilmiy Maqolalar Platformasi',

    statsCollections: 'To\'plam',
    statsArticles: 'Maqola',
    statsAuthors: 'Muallif',
    statsDOI: 'DOI',

    popularArticles: 'Mashhur maqolalar',
    latestArticles: 'So\'nggi maqolalar',
    viewAll: 'Barchasini ko\'rish',
    allCollections: 'Barcha to\'plamlar',
    collectionsPageDescription: 'Turli yo\'nalishlardagi ilmiy maqolalar to\'plamlari',
    all: 'Barchasi',
    noCollectionsFound: 'To\'plam topilmadi',
    noCollectionsFoundDescription: 'Ushbu kategoriyada hozircha to\'plamlar mavjud emas',

    views: 'ko\'rildi',
    abstract: 'Annotatsiya',
    keywords: 'Kalit so\'zlar',
    authors: 'Mualliflar',
    citation: 'Iqtibos',
    statistics: 'Statistika',
    downloads: 'Yuklab olishlar',
    citations: 'Iqtibaslar',
    copyDOI: 'DOI nusxalash',
    share: 'Ulashish',
    downloadPDF: 'PDF yuklab olish',
    publishedOn: 'Nashr qilingan',
    articlesCount: 'maqola',

    searchPlaceholder: 'Maqola, muallif yoki kalit so\'z bo\'yicha qidiring...',
    searchResults: 'natija topildi',
    noResults: 'Hech narsa topilmadi',
    startSearching: 'Qidirishni boshlang',
    searchDescription: 'Maqola, muallif yoki kalit so\'z bo\'yicha qidiring',

    backToCollections: 'To\'plamlarga qaytish',
    backToCollection: 'To\'plamga qaytish',
    backToHome: 'Bosh sahifaga qaytish',
    notFound: 'topilmadi',
    collectionNotFound: 'To\'plam topilmadi',
    articleNotFound: 'Maqola topilmadi',
    noArticles: 'Maqolalar mavjud emas',
    noArticlesDescription: 'Ushbu to\'plamda hozircha maqolalar yo\'q',

    adminPanel: 'Admin Panel',
    adminDescription: 'To\'plamlar va maqolalarni boshqarish',
    overview: 'Umumiy',
    manageCollections: 'To\'plamlarni boshqarish',
    manageArticles: 'Maqolalarni boshqarish',
    totalCollections: 'Jami to\'plamlar',
    totalArticles: 'Jami maqolalar',
    totalAuthors: 'Jami mualliflar',
    newCollection: 'Yangi to\'plam',
    newArticle: 'Yangi maqola',
    createCollection: 'Yangi to\'plam yaratish',
    addArticle: 'Yangi maqola qo\'shish',
    name: 'Nomi',
    description: 'Tavsif',
    category: 'Yo\'nalish',
    title: 'Sarlavha',
    keywords_: 'Kalit so\'zlar',
    save: 'Saqlash',
    cancel: 'Bekor qilish',
    edit: 'Tahrirlash',
    delete: 'O\'chirish',

    login: 'Login',
    password: 'Parol',
    loginButton: 'Kirish',
    loginTitle: 'Admin panelga kirish',
    loginDescription: 'Davom etish uchun hisobingizga kiring',
    loginError: 'Login yoki parol noto\'g\'ri',
    logout: 'Chiqish',

    publishArticle: 'Ilmiy maqolangizni nashr qiling',
    publishDescription: 'Platformamizda ilmiy tadqiqotlaringizni nashr eting va DOI oluvchi bo\'ling',
    getStarted: 'Boshlash',

    footerDescription: 'Ilmiy maqolalarni to\'plamlar asosida boshqarish va nashr etish platformasi. O\'zbekiston olimlarining tadqiqotlarini dunyoga taqdim etamiz.',
    quickLinks: 'Tezkor havolalar',
    contact: 'Aloqa',
    copyright: 'Ilmiy Maqolalar Platformasi. Barcha huquqlar himoyalangan.',

    copied: 'Nusxalandi!',
    shareComingSoon: 'Ulashish funksiyasi tez orada qo\'shiladi',
    demoNote: 'Hozirda mock data bilan ishlayapsiz. Supabase ulanganidan keyin haqiqiy CRUD operatsiyalar ishlaydi.',
    supabaseNote: 'To\'liq funksionallik uchun Supabase ulanishi kerak',
    requiredFeatures: 'Kerakli imkoniyatlar:',

    // Publication Ethics
    ethicsTitle: 'Nashr etika',
    ethicsSection1Title: '1. Mualliflarning mas\'uliyati va majburiyatlari',
    ethicsSection1Desc: 'Mualliflar jurnalga maqola topshirar ekan, quyidagi talablarga so\'zsiz rioya qilishlari shart:',
    ethicsPoint1Title: 'Asllik va plagiatga yo\'l qo\'yilmasligi',
    ethicsPoint1Desc: 'Maqola original bo\'lishi va boshqa nashrlarda chop etilmagan bo\'lishi kerak. O\'zganing fikri yoki tadqiqot natijasidan foydalanilganda iqtibos (citation) keltirish majburiydir.',
    ethicsPoint2Title: 'Ma\'lumotlarning haqqoniyligi',
    ethicsPoint2Desc: 'Annotatsiyada ta\'kidlanganidek, keltirilgan statistik ko\'rsatkichlar va ilmiy faktlarning anliqligi uchun muallif shaxsan javobgar. Soxtalashttirilgan ma\'lumotlar (fabrication) qat\'iyan man etiladi.',
    ethicsPoint3Title: 'Mualliflik huquqi',
    ethicsPoint3Desc: 'Maqola mualliflari ro\'yxatiga tadqiqotga bevosita hissa qo\'shgan shaxslargina kiritilishi lozim.',
    ethicsPoint4Title: 'Manfaatlar to\'qnashuvi',
    ethicsPoint4Desc: 'Muallif tadqiqot natijasiga ta\'sir ko\'rsatishi mumkin bo\'lgan har qanday moliyaviy yoki shaxsiy manfaatlar to\'qnashuvi haqida tahririyatni ogohlantirlshi lozim.',
    ethicsSection2Title: '2. Tahririyat hay\'atining etik tamoyillari',
    ethicsSection2Desc: 'Jurnal tahririyati "ochiqlik va xolislik" tamoyili asosida ish yuritadi:',
    ethicsPoint5Title: 'Kamsitishga yo\'l qo\'ymaslik',
    ethicsPoint5Desc: 'Maqolalar muallifning jinsi, irqi, diniy qarashlari yoki lavozimidan qat\'i nazar, faqatgina ilmiy qimmati va dolzarbligi asosida baholanadi.',
    ethicsPoint6Title: 'Konfidentsiallik',
    ethicsPoint6Desc: 'Tahririyat ko\'rib chiqilayotgan maqola mazmunini nashr etilmaguncha uchinchi shaxslarga oshkor qilmasligi shart.',
    ethicsPoint7Title: 'Qaror qabul qilish',
    ethicsPoint7Desc: 'Maqolani chop etish yoki rad etish haqidagi yakuniy qaror taqrizchilar xulosasi va tahririyat kengashi muhokamasi asosida qabul qilinadi.',
  },

  ru: {
    home: 'Главная',
    collections: 'Коллекции',
    forAuthors: 'Для авторов',
    publicationEthics: 'Этика публикации',
    admin: 'Админ',
    search: 'Поиск',

    heroTitle: 'Откройте научные знания',
    heroSubtitle: 'Изучайте последние научные исследования и статьи, опубликованные учеными Узбекистана',
    platformName: 'Платформа Научных Статей Узбекистана',

    statsCollections: 'Коллекция',
    statsArticles: 'Статья',
    statsAuthors: 'Автор',
    statsDOI: 'DOI',

    popularArticles: 'Популярные статьи',
    latestArticles: 'Последние статьи',
    viewAll: 'Показать все',
    allCollections: 'Все коллекции',
    collectionsPageDescription: 'Коллекции научных статей по разным направлениям',
    all: 'Все',
    noCollectionsFound: 'Коллекция не найдена',
    noCollectionsFoundDescription: 'В этой категории пока нет коллекций',

    views: 'просмотров',
    abstract: 'Аннотация',
    keywords: 'Ключевые слова',
    authors: 'Авторы',
    citation: 'Цитирование',
    statistics: 'Статистика',
    downloads: 'Скачивания',
    citations: 'Цитаты',
    copyDOI: 'Скопировать DOI',
    share: 'Поделиться',
    downloadPDF: 'Скачать PDF',
    publishedOn: 'Опубликовано',
    articlesCount: 'статей',

    searchPlaceholder: 'Поиск по статье, автору или ключевому слову...',
    searchResults: 'результатов найдено',
    noResults: 'Ничего не найдено',
    startSearching: 'Начните поиск',
    searchDescription: 'Поиск по статье, автору или ключевому слову',

    backToCollections: 'Вернуться к коллекциям',
    backToCollection: 'Вернуться к коллекции',
    backToHome: 'Вернуться на главную',
    notFound: 'не найдено',
    collectionNotFound: 'Коллекция не найдена',
    articleNotFound: 'Статья не найдена',
    noArticles: 'Статьи отсутствуют',
    noArticlesDescription: 'В этой коллекции пока нет статей',

    adminPanel: 'Панель администратора',
    adminDescription: 'Управление коллекциями и статьями',
    overview: 'Обзор',
    manageCollections: 'Управление коллекциями',
    manageArticles: 'Управление статьями',
    totalCollections: 'Всего коллекций',
    totalArticles: 'Всего статей',
    totalAuthors: 'Всего авторов',
    newCollection: 'Новая коллекция',
    newArticle: 'Новая статья',
    createCollection: 'Создать новую коллекцию',
    addArticle: 'Добавить новую статью',
    name: 'Название',
    description: 'Описание',
    category: 'Категория',
    title: 'Заголовок',
    keywords_: 'Ключевые слова',
    save: 'Сохранить',
    cancel: 'Отмена',
    edit: 'Редактировать',
    delete: 'Удалить',

    login: 'Логин',
    password: 'Пароль',
    loginButton: 'Войти',
    loginTitle: 'Вход в панель администратора',
    loginDescription: 'Войдите в свою учетную запись для продолжения',
    loginError: 'Неверный логин или пароль',
    logout: 'Выйти',

    publishArticle: 'Опубликуйте свою научную статью',
    publishDescription: 'Публикуйте свои научные исследования на нашей платформе и получите DOI',
    getStarted: 'Начать',

    footerDescription: 'Платформа для управления и публикации научных статей на основе коллекций. Представляем исследования узбекских ученых миру.',
    quickLinks: 'Быстрые ссылки',
    contact: 'Контакты',
    copyright: 'Платформа Научных Статей. Все права защищены.',

    copied: 'Скопировано!',
    shareComingSoon: 'Функция публикации скоро будет добавлена',
    demoNote: 'Сейчас вы работаете с демо-данными. После подключения Supabase будут работать реальные CRUD операции.',
    supabaseNote: 'Для полной функциональности требуется подключение Supabase',
    requiredFeatures: 'Необходимые возможности:',

    // Publication Ethics
    ethicsTitle: 'Этика публикации',
    ethicsSection1Title: '1. Ответственность и обязательства авторов',
    ethicsSection1Desc: 'Авторы, отправляющие статью в журнал, должны соблюдать следующие требования:',
    ethicsPoint1Title: 'Оригинальность и отсутствие плагиата',
    ethicsPoint1Desc: 'Статья должна быть оригинальной и не публиковаться в других изданиях. При использовании своих идей или результатов исследований необходимо цитировать (citation).',
    ethicsPoint2Title: 'Точность данных',
    ethicsPoint2Desc: 'Согласно аннотации, автор несет полную ответственность за точность представленных статистических показателей и научных фактов. Искажение данных (fabrication) строго запрещено.',
    ethicsPoint3Title: 'Авторские права',
    ethicsPoint3Desc: 'В список авторов статьи должны быть включены все лица, внесшие значительный вклад в исследование без явного разрешения.',
    ethicsPoint4Title: 'Конфликт интересов',
    ethicsPoint4Desc: 'Автор должен уведомить редакцию о любых финансовых или личных интересах, которые могут повлиять на результаты исследования.',
    ethicsSection2Title: '2. Этические принципы редакционного совета',
    ethicsSection2Desc: 'Редакционный совет журнала действует на основе принципов "честности и справедливости":',
    ethicsPoint5Title: 'Отсутствие дискриминации',
    ethicsPoint5Desc: 'Статьи оцениваются исключительно по их научному значению и релевантности, независимо от пола, этнической принадлежности, религиозных взглядов или должности автора.',
    ethicsPoint6Title: 'Конфиденциальность',
    ethicsPoint6Desc: 'Содержание статьи, находящейся на рассмотрении, не должно быть раскрыто третьим лицам до ее публикации.',
    ethicsPoint7Title: 'Принятие решения',
    ethicsPoint7Desc: 'Финальное решение о публикации или отказе от публикации статьи принимается на основе рекомендаций рецензентов и обсуждения редакционного совета.',
  },

  en: {
    home: 'Home',
    collections: 'Collections',
    forAuthors: 'For Authors',
    publicationEthics: 'Publication Ethics',
    admin: 'Admin',
    search: 'Search',

    heroTitle: 'Discover Scientific Knowledge',
    heroSubtitle: 'Explore the latest scientific research and articles published by scholars of Uzbekistan',
    platformName: 'Scientific Articles Platform of Uzbekistan',

    statsCollections: 'Collections',
    statsArticles: 'Articles',
    statsAuthors: 'Authors',
    statsDOI: 'DOI',

    popularArticles: 'Popular Articles',
    latestArticles: 'Latest Articles',
    viewAll: 'View All',
    allCollections: 'All Collections',
    collectionsPageDescription: 'Scientific article collections in different directions',
    all: 'All',
    noCollectionsFound: 'No collections found',
    noCollectionsFoundDescription: 'There are no collections in this category yet',

    views: 'views',
    abstract: 'Abstract',
    keywords: 'Keywords',
    authors: 'Authors',
    citation: 'Citation',
    statistics: 'Statistics',
    downloads: 'Downloads',
    citations: 'Citations',
    copyDOI: 'Copy DOI',
    share: 'Share',
    downloadPDF: 'Download PDF',
    publishedOn: 'Published',
    articlesCount: 'articles',

    searchPlaceholder: 'Search by article, author, or keyword...',
    searchResults: 'results found',
    noResults: 'No results found',
    startSearching: 'Start searching',
    searchDescription: 'Search by article, author, or keyword',

    backToCollections: 'Back to collections',
    backToCollection: 'Back to collection',
    backToHome: 'Back to home',
    notFound: 'not found',
    collectionNotFound: 'Collection not found',
    articleNotFound: 'Article not found',
    noArticles: 'No articles available',
    noArticlesDescription: 'This collection doesn\'t have any articles yet',

    adminPanel: 'Admin Panel',
    adminDescription: 'Manage collections and articles',
    overview: 'Overview',
    manageCollections: 'Manage Collections',
    manageArticles: 'Manage Articles',
    totalCollections: 'Total Collections',
    totalArticles: 'Total Articles',
    totalAuthors: 'Total Authors',
    newCollection: 'New Collection',
    newArticle: 'New Article',
    createCollection: 'Create New Collection',
    addArticle: 'Add New Article',
    name: 'Name',
    description: 'Description',
    category: 'Category',
    title: 'Title',
    keywords_: 'Keywords',
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',

    login: 'Login',
    password: 'Password',
    loginButton: 'Sign In',
    loginTitle: 'Sign in to Admin Panel',
    loginDescription: 'Sign in to your account to continue',
    loginError: 'Invalid login or password',
    logout: 'Logout',

    publishArticle: 'Publish Your Scientific Article',
    publishDescription: 'Publish your scientific research on our platform and get a DOI',
    getStarted: 'Get Started',

    footerDescription: 'A platform for managing and publishing scientific articles based on collections. Presenting research by Uzbekistan scholars to the world.',
    quickLinks: 'Quick Links',
    contact: 'Contact',
    copyright: 'Scientific Articles Platform. All rights reserved.',

    copied: 'Copied!',
    shareComingSoon: 'Share feature coming soon',
    demoNote: 'Currently working with mock data. Real CRUD operations will work after Supabase connection.',
    supabaseNote: 'Supabase connection required for full functionality',
    requiredFeatures: 'Required features:',

    // Publication Ethics
    ethicsTitle: 'Publication Ethics',
    ethicsSection1Title: '1. Author\'s Responsibility and Obligations',
    ethicsSection1Desc: 'Authors submitting an article to the journal must adhere to the following requirements:',
    ethicsPoint1Title: 'Originality and No Plagiarism',
    ethicsPoint1Desc: 'The article must be original and not published elsewhere. When using one\'s own ideas or research results, proper citation (citation) is mandatory.',
    ethicsPoint2Title: 'Data Accuracy',
    ethicsPoint2Desc: 'According to the abstract, the author is fully responsible for the accuracy of the presented statistical indicators and scientific facts. Data fabrication is strictly prohibited.',
    ethicsPoint3Title: 'Copyright',
    ethicsPoint3Desc: 'The list of article authors must include all individuals who made a significant contribution to the research without explicit permission.',
    ethicsPoint4Title: 'Conflict of Interest',
    ethicsPoint4Desc: 'The author must inform the editorial board about any financial or personal interests that may influence the results of the research.',
    ethicsSection2Title: '2. Editorial Board\'s Ethical Principles',
    ethicsSection2Desc: 'The journal editorial board operates on the principles of "honesty and fairness":',
    ethicsPoint5Title: 'No Discrimination',
    ethicsPoint5Desc: 'Articles are evaluated exclusively based on their scientific value and relevance, regardless of the author\'s gender, ethnicity, religious beliefs, or position.',
    ethicsPoint6Title: 'Confidentiality',
    ethicsPoint6Desc: 'The content of an article under consideration must not be disclosed to third parties before its publication.',
    ethicsPoint7Title: 'Decision Making',
    ethicsPoint7Desc: 'The final decision to publish or reject an article is made based on the recommendations of reviewers and the discussion of the editorial board.',
  },
};