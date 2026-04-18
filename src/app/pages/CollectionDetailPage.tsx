import { useState, useEffect } from 'react';
import { ArticleCard } from '../components/ArticleCard';
import { ApiService, Collection, Article } from '../services/api';
import { ArrowLeft, BookOpen, Calendar, FileText } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useTranslation } from 'react-i18next';
import { getLocalizedText } from '../utils/localization';

interface CollectionDetailPageProps {
  collectionId: string;
  onNavigate: (page: string, id?: string) => void;
}

export function CollectionDetailPage({ collectionId, onNavigate }: CollectionDetailPageProps) {
  const [collection, setCollection] = useState<Collection | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const { t, i18n } = useTranslation();
  const locale = i18n.language === 'ru' ? 'ru-RU' : i18n.language === 'en' ? 'en-US' : 'uz-UZ';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [collectionData, articlesData] = await Promise.all([
          ApiService.fetchCollection(collectionId, i18n.language),
          ApiService.fetchArticlesByCollection(collectionId, i18n.language),
        ]);
        setCollection(collectionData);
        setArticles(articlesData);
      } catch (error) {
        console.error('Error fetching collection:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [collectionId, i18n.language]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg">{t('loading')}</div>
      </div>
    );
  }

  if (!collection) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t('collectionNotFound')}</h2>
        <p className="text-muted-foreground mb-6">{t('collectionNotFoundDescription')}</p>
        <Button onClick={() => onNavigate('collections')}>
          {t('backToCollections')}
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => onNavigate('collections')}
        className="gap-2 -ml-4"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('backToCollections')}
      </Button>

      {/* Collection Header */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12 space-y-4">
        <Badge variant="secondary" className="mb-2">
          {collection.category}
        </Badge>
        <h1 className="text-3xl md:text-4xl font-bold">
          {getLocalizedText(collection, 'title', i18n.language)}
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          {getLocalizedText(collection, 'description', i18n.language)}
        </p>

        <div className="flex flex-wrap gap-4 pt-4">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4" />
            <span>
              {t('publishedOn')} {new Date(collection.publishedAt).toLocaleDateString(locale)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <FileText className="w-4 h-4" />
            <span>
              {collection.articleCount} {t('articlesCount')}
            </span>
          </div>
        </div>
      </div>

      {/* Articles */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">{t('collectionArticles')}</h2>

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard
                key={article._id}
                article={article}
                onClick={() => onNavigate('article', article._id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">{t('noArticles')}</h3>
            <p className="text-muted-foreground">{t('noArticlesDescription')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
