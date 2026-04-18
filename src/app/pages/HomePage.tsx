import { useState, useEffect } from 'react';
import { SearchBar } from '../components/SearchBar';
import { CollectionCard } from '../components/CollectionCard';
import { ArticleCard } from '../components/ArticleCard';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ApiService, Collection, Article } from '../services/api';
import { TrendingUp, Clock, BookOpen, Users, FileText, Award } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface HomePageProps {
  onNavigate: (page: string, id?: string) => void;
  onSearch: (query: string) => void;
}

export function HomePage({ onNavigate, onSearch }: HomePageProps) {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [popularArticles, setPopularArticles] = useState<Article[]>([]);
  const [recentArticles, setRecentArticles] = useState<Article[]>([]);
  const [authorsCount, setAuthorsCount] = useState<number>(0);
  const [articlesCount, setArticlesCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [collectionsData, popularData, recentData, authorsData, articlesData] = await Promise.all([
          ApiService.fetchCollections(i18n.language),
          ApiService.fetchPopularArticles(3, i18n.language),
          ApiService.fetchRecentArticles(6, i18n.language),
          ApiService.fetchAuthorsCount(),
          ApiService.fetchArticlesCount(),
        ]);
        setCollections(collectionsData);
        setPopularArticles(popularData);
        setRecentArticles(recentData);
        setAuthorsCount(authorsData);
        setArticlesCount(articlesData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [i18n.language]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg">{t('loading')}</div>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16 -mt-px">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge className="mb-4" variant="secondary">
              {t('platformName')}
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              {t('heroTitle')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('heroSubtitle')}
            </p>
            <div className="max-w-2xl mx-auto pt-4">
              <SearchBar onSearch={onSearch} />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg p-4 text-center border shadow-sm">
              <BookOpen className="w-6 h-6 mx-auto text-blue-600 mb-2" />
              <div className="text-2xl font-bold">{collections.length}</div>
              <div className="text-sm text-muted-foreground">{t('statsCollections')}</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border shadow-sm">
              <FileText className="w-6 h-6 mx-auto text-green-600 mb-2" />
              <div className="text-2xl font-bold">{articlesCount}</div>
              <div className="text-sm text-muted-foreground">{t('statsArticles')}</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border shadow-sm">
              <Users className="w-6 h-6 mx-auto text-purple-600 mb-2" />
              <div className="text-2xl font-bold">{authorsCount}</div>
              <div className="text-sm text-muted-foreground">{t('statsAuthors')}</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center border shadow-sm">
              <Award className="w-6 h-6 mx-auto text-orange-600 mb-2" />
              <div className="text-2xl font-bold">100%</div>
              <div className="text-sm text-muted-foreground">{t('statsDOI')}</div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 space-y-12">
        {/* Popular Articles */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h2 className="text-2xl md:text-3xl font-bold">{t('popularArticles')}</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularArticles.map((article) => (
              <ArticleCard
                key={article._id}
                article={article}
                onClick={() => onNavigate('article', article._id)}
              />
            ))}
          </div>
        </section>

        {/* Latest Articles */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Clock className="w-6 h-6 text-primary" />
              <h2 className="text-2xl md:text-3xl font-bold">{t('latestArticles')}</h2>
            </div>
            <Button variant="outline" onClick={() => onNavigate('collections')}>
              {t('viewAll')}
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentArticles.map((article) => (
              <ArticleCard
                key={article._id}
                article={article}
                onClick={() => onNavigate('article', article._id)}
              />
            ))}
          </div>
        </section>

        {/* Collections Preview */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-primary" />
              <h2 className="text-2xl md:text-3xl font-bold">{t('allCollections')}</h2>
            </div>
            <Button variant="outline" onClick={() => onNavigate('collections')}>
              {t('allCollections')}
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.slice(0, 3).map((collection) => (
              <CollectionCard
                key={collection._id}
                collection={collection}
                onClick={() => onNavigate('collection', collection._id)}
              />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {t('publishArticle')}
          </h2>
          <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
            {t('publishDescription')}
          </p>
          <Button size="lg" variant="secondary" onClick={() => onNavigate('admin')}>
            {t('getStarted')}
          </Button>
        </section>
      </div>
    </div>
  );
}
