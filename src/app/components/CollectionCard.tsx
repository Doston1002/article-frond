import { Collection, buildAssetUrl } from '../services/api';
import { BookOpen, Calendar, FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { getLocalizedText } from '../utils/localization';

interface CollectionCardProps {
  collection: Collection;
  onClick?: () => void;
}

export function CollectionCard({ collection, onClick }: CollectionCardProps) {
  const { i18n } = useTranslation();
  const title = getLocalizedText(collection, 'title', i18n.language);
  const description = getLocalizedText(collection, 'description', i18n.language);

  return (
    <Card
      className="hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/50 overflow-hidden"
      onClick={onClick}
    >
      {/* Cover Image */}
      {collection.coverImage && (
        <div className="relative h-48 w-full overflow-hidden bg-muted">
          <img
            src={buildAssetUrl(collection.coverImage)}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <Badge variant="secondary" className="absolute top-4 left-4">
            {collection.category}
          </Badge>
          <div className="absolute bottom-4 right-4 flex items-center gap-1 text-white text-sm bg-black/50 px-2 py-1 rounded">
            <FileText className="w-4 h-4" />
            <span>{collection.articleCount}</span>
          </div>
        </div>
      )}

      <CardHeader>
        {!collection.coverImage && (
          <div className="flex items-start justify-between mb-2">
            <Badge variant="secondary" className="mb-2">
              {collection.category}
            </Badge>
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <FileText className="w-4 h-4" />
              <span>{collection.articleCount}</span>
            </div>
          </div>
        )}
        <CardTitle className="text-xl hover:text-primary transition-colors">
          {title}
        </CardTitle>
        <CardDescription className="line-clamp-2 mt-2">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>{new Date(collection.publishedAt).toLocaleDateString('uz-UZ')}</span>
        </div>
      </CardContent>
    </Card>
  );
}
