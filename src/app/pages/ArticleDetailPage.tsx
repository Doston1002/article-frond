import { useState, useEffect } from 'react';
import { ApiService, Article, Collection, buildAssetUrl } from '../services/api';
import { PDFViewer } from '../components/PDFViewer';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import {
  ArrowLeft,
  Calendar,
  Eye,
  Users,
  FileText,
  Copy,
  Share2,
  Download,
  ExternalLink,
} from 'lucide-react';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { getLocalizedText } from '../utils/localization';

interface ArticleDetailPageProps {
  articleId: string;
  onNavigate: (page: string, id?: string) => void;
}

export function ArticleDetailPage({ articleId, onNavigate }: ArticleDetailPageProps) {
  const [article, setArticle] = useState<Article | null>(null);
  const [collection, setCollection] = useState<Collection | null>(null);
  const [loading, setLoading] = useState(true);
  const { t, i18n } = useTranslation();
  const locale = i18n.language === 'ru' ? 'ru-RU' : i18n.language === 'en' ? 'en-US' : 'uz-UZ';
  const title = getLocalizedText(article, 'title', i18n.language);
  const abstract = getLocalizedText(article, 'abstract', i18n.language);
  const collectionTitle = getLocalizedText(collection, 'title', i18n.language);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const articleData = await ApiService.fetchArticle(articleId, i18n.language);
        setArticle(articleData);
        setCollection(articleData.collectionId);
      } catch (error) {
        console.error('Error fetching article:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [articleId, i18n.language]);

  useEffect(() => {
    const incrementViews = async () => {
      try {
        await ApiService.incrementArticleViews(articleId);
      } catch {
        // ignore view increment failures
      }
    };

    incrementViews();
  }, [articleId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg">{t('loading')}</div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t('articleNotFound')}</h2>
        <p className="text-muted-foreground mb-6">{t('articleNotFoundDescription')}</p>
        <Button onClick={() => onNavigate('home')}>{t('backToHome')}</Button>
      </div>
    );
  }

  const handleCopyDOI = () => {
    navigator.clipboard.writeText(article.doi);
    toast.success(t('copyDOISuccess'));
  };

  const handleDownloadPdf = () => {
    if (!article.pdfUrl) {
      toast.error(t('pdfNotFound'));
      return;
    }

    const link = document.createElement('a');
    link.href = buildAssetUrl(article.pdfUrl);
    link.download = `${title.replace(/\s+/g, '_').replace(/[^\w\-\.]/g, '') || 'article'}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleShare = () => {
    toast.info(t('shareComingSoon'));
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => onNavigate('collection', article.collectionId._id)}
        className="gap-2 -ml-4"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('backToCollection')}
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Article Header */}
          <div className="space-y-4">
            {collection && (
              <Badge
                variant="secondary"
                className="cursor-pointer"
                onClick={() => onNavigate('collection', collection._id)}
              >
                {collectionTitle}
              </Badge>
            )}
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">{title}</h1>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{new Date(article.publishedAt).toLocaleDateString(locale)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                <span>{article.views} {t('views')}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2">
              <Button variant="default" className="gap-2" onClick={handleDownloadPdf}>
                <Download className="w-4 h-4" />
                {t('downloadPDF')}
              </Button>
              <Button variant="outline" onClick={handleCopyDOI} className="gap-2">
                <Copy className="w-4 h-4" />
                {t('copyDOI')}
              </Button>
              <Button variant="outline" onClick={handleShare} className="gap-2">
                <Share2 className="w-4 h-4" />
                {t('share')}
              </Button>
            </div>
          </div>

          <Separator />

          {/* Abstract */}
          <div className="space-y-3">
            <h2 className="text-xl font-semibold">{t('abstract')}</h2>
            <p className="text-muted-foreground leading-relaxed">{abstract}</p>
          </div>

          {/* Keywords */}
          <div className="space-y-3">
            <h2 className="text-xl font-semibold">{t('keywords')}</h2>
            <div className="flex flex-wrap gap-2">
              {article.keywords.map((keyword, idx) => (
                <Badge key={idx} variant="secondary">
                  {keyword}
                </Badge>
              ))}
            </div>
          </div>

          {/* PDF Viewer */}
          <PDFViewer pdfUrl={article.pdfUrl} title={title} />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Authors */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Users className="w-5 h-5" />
                {t('authors')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {article.authors.map((author) => (
                <div key={author.id} className="space-y-1">
                  <p className="font-semibold">{author.name}</p>
                  <p className="text-sm text-muted-foreground">{author.affiliation}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* DOI */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t('copyDOI')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <code className="block bg-muted p-3 rounded text-sm break-all">{article.doi}</code>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyDOI}
                  className="w-full gap-2"
                >
                  <Copy className="w-4 h-4" />
                  {t('copy')}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Citation */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t('citation')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="bg-muted p-3 rounded text-sm">
                  <p className="text-xs leading-relaxed">
                    {article.authors.map((a) => a.name).join(', ')} ({new Date(article.publishedAt).getFullYear()}). {title}. {collectionTitle}. DOI: {article.doi}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const citation = `${article.authors.map((a) => a.name).join(', ')} (${new Date(article.publishedAt).getFullYear()}). ${title}. ${collectionTitle}. DOI: ${article.doi}`;
                    navigator.clipboard.writeText(citation);
                    toast.success(t('copyCitationSuccess'));
                  }}
                  className="w-full gap-2"
                >
                  <Copy className="w-4 h-4" />
                  {t('copy')}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t('statistics')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">{t('views')}</span>
                <span className="font-semibold">{article.views}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">{t('downloads')}</span>
                <span className="font-semibold">-</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">{t('citations')}</span>
                <span className="font-semibold">-</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
