import { Article } from '../services/api';
import { Calendar, Eye, Users, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { getLocalizedText } from '../utils/localization';

interface ArticleCardProps {
  article: Article;
  onClick?: () => void;
  showCollection?: boolean;
}

export function ArticleCard({ article, onClick, showCollection = false }: ArticleCardProps) {
  const { i18n, t } = useTranslation();
  const locale = i18n.language === 'ru' ? 'ru-RU' : i18n.language === 'en' ? 'en-US' : 'uz-UZ';
  const title = getLocalizedText(article, 'title', i18n.language);
  const abstract = getLocalizedText(article, 'abstract', i18n.language);

  return (
    <Card className="hover:shadow-lg transition-all duration-300 h-full flex flex-col">
      <CardHeader>
        <CardTitle
          className="text-lg hover:text-primary transition-colors cursor-pointer line-clamp-2"
          onClick={onClick}
        >
          {title}
        </CardTitle>
        <CardDescription className="line-clamp-3 mt-2">
          {abstract}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="w-4 h-4" />
            <span className="line-clamp-1">{article.authors.map((a) => a.name).join(', ')}</span>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{new Date(article.publishedAt).toLocaleDateString(locale)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              <span>{article.views} {t('views')}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {article.keywords.slice(0, 3).map((keyword, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {keyword}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t">
          <span className="text-xs text-muted-foreground font-mono">
            {t('doiLabel')} {article.doi}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClick}
            className="gap-1"
          >
            {t('viewDetails')}
            <ExternalLink className="w-3 h-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
