import { useState, useEffect } from 'react';
import { ArticleCard } from '../components/ArticleCard';
import { SearchBar } from '../components/SearchBar';
import { ApiService, Article } from '../services/api';
import { Button } from '../components/ui/button';
import { ArrowLeft, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface SearchResultsPageProps {
  initialQuery?: string;
  onNavigate: (page: string, id?: string) => void;
}

export function SearchResultsPage({ initialQuery = '', onNavigate }: SearchResultsPageProps) {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Article[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    if (initialQuery) {
      handleSearch(initialQuery);
    }
  }, [initialQuery, i18n.language]);

  const handleSearch = async (searchQuery: string) => {
    setQuery(searchQuery);
    if (searchQuery.trim()) {
      setLoading(true);
      try {
        const searchResults = await ApiService.searchArticles(searchQuery, i18n.language);
        setResults(searchResults);
        setHasSearched(true);
      } catch (error) {
        console.error('Error searching:', error);
        setResults([]);
        setHasSearched(true);
      } finally {
        setLoading(false);
      }
    } else {
      setResults([]);
      setHasSearched(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => onNavigate('home')}
        className="gap-2 -ml-4"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('backToHome')}
      </Button>

      {/* Search Section */}
      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold">{t('search')}</h1>
        <SearchBar onSearch={handleSearch} placeholder={t('searchPlaceholder')} />
      </div>

      {/* Results */}
      {hasSearched && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              {loading
                ? t('loading')
                : results.length > 0
                ? `${results.length} ${t('searchResults')}`
                : t('noResults')}
            </h2>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((article) => (
                <ArticleCard
                  key={article._id}
                  article={article}
                  onClick={() => onNavigate('article', article._id)}
                />
              ))}
            </div>
          ) : (
            !loading && (
              <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <Search className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">{t('noResults')}</h3>
                <p className="text-muted-foreground">
                  "{query}" {t('noResultsDescription')}
                </p>
              </div>
            )
          )}
        </div>
      )}

      {!hasSearched && (
        <div className="text-center py-16">
          <Search className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">{t('startSearching')}</h3>
          <p className="text-muted-foreground">{t('searchDescription')}</p>
        </div>
      )}
    </div>
  );
}
