import { useState, useEffect } from 'react';
import { CollectionCard } from '../components/CollectionCard';
import { ArticleCard } from '../components/ArticleCard';
import { ApiService, Collection, Article } from '../services/api';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, BookOpen, FileText, Calendar } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useTranslation } from 'react-i18next';

interface CollectionsPageProps {
  onNavigate: (page: string, id?: string) => void;
}

export function CollectionsPage({ onNavigate }: CollectionsPageProps) {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const data = await ApiService.fetchCollections(i18n.language);
        setCollections(data);
      } catch (error) {
        console.error('Error fetching collections:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCollections();
  }, [i18n.language]);

  const categories = ['all', ...new Set(collections.map(c => c.category))];

  const filteredCollections =
    selectedCategory === 'all'
      ? collections
      : collections.filter(c => c.category === selectedCategory);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg">Yuklanmoqda...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <Button
          variant="ghost"
          onClick={() => onNavigate('home')}
          className="gap-2 -ml-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Orqaga
        </Button>

        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            {t('allCollections')}
          </h1>
          <p className="text-muted-foreground text-lg">
            {t('collectionsPageDescription')}
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Badge
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            className="cursor-pointer px-4 py-2 text-sm"
            onClick={() => setSelectedCategory(category)}
          >
            {category === 'all' ? t('all') : category}
          </Badge>
        ))}
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCollections.map((collection) => (
          <CollectionCard
            key={collection._id}
            collection={collection}
            onClick={() => onNavigate('collection', collection._id)}
          />
        ))}
      </div>

      {filteredCollections.length === 0 && (
        <div className="text-center py-16">
          <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">{t('noCollectionsFound')}</h3>
          <p className="text-muted-foreground">
            {t('noCollectionsFoundDescription')}
          </p>
        </div>
      )}
    </div>
  );
}
