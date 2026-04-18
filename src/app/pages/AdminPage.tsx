import { ChangeEvent, DragEvent, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import {
  ArrowLeft,
  Plus,
  Trash2,
  Edit2,
  Save,
  BookOpen,
  FileText,
  Users,
  Upload,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  ApiService,
  Article,
  Collection,
  NewArticle,
  NewCollection,
} from '../services/api';

interface AdminPageProps {
  onNavigate: (page: string) => void;
}

export function AdminPage({ onNavigate }: AdminPageProps) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');
  const [collections, setCollections] = useState<Collection[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [collectionsData, articlesData] = await Promise.all([
        ApiService.fetchCollections(),
        ApiService.fetchArticles(),
      ]);
      setCollections(collectionsData);
      setArticles(articlesData);
    } catch (error) {
      console.error('Error loading admin data:', error);
      toast.error(t('backendLoadError'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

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
          {t('backToHome')}
        </Button>

        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">{t('adminPanel')}</h1>
          <p className="text-muted-foreground text-lg">
            {t('adminDescription')}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-16">{t('loading')}</div>
      ) : (
        <>
          {/* Info Alert */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-900">
              {t('backendLoadingInfo')}
            </p>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview" className="gap-2">
                <BookOpen className="w-4 h-4" />
                {t('overview')}
              </TabsTrigger>
              <TabsTrigger value="collections" className="gap-2">
                <BookOpen className="w-4 h-4" />
                {t('collections')}
              </TabsTrigger>
              <TabsTrigger value="articles" className="gap-2">
                <FileText className="w-4 h-4" />
                {t('articles')}
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-blue-600" />
                      {t('collections')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">{collections.length}</p>
                    <p className="text-sm text-muted-foreground mt-1">{t('totalCollections')}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-green-600" />
                      {t('articles')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">{articles.length}</p>
                    <p className="text-sm text-muted-foreground mt-1">{t('totalArticles')}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-purple-600" />
                      {t('authors')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">{Array.from(
                      new Set(articles.flatMap((article) => article.authors.map((author) => author.name)))
                    ).length}</p>
                    <p className="text-sm text-muted-foreground mt-1">{t('totalAuthors')}</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>{t('backendConnection')}</CardTitle>
                  <CardDescription>
                    {t('backendConnectionDescription')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted p-4 rounded-lg space-y-2">
                    <h4 className="font-semibold">{t('requiredFeatures')}</h4>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4 list-disc">
                      <li>{t('collectionCrud')}</li>
                      <li>{t('articleCrud')}</li>
                      <li>{t('pdfUploadSave')}</li>
                      <li>{t('doiStorage')}</li>
                      <li>{t('adminAuthentication')}</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Collections Tab */}
            <TabsContent value="collections" className="space-y-6 mt-6">
              <CollectionManagement
                collections={collections}
                refresh={loadData}
              />
            </TabsContent>

            {/* Articles Tab */}
            <TabsContent value="articles" className="space-y-6 mt-6">
              <ArticleManagement
                collections={collections}
                articles={articles}
                refresh={loadData}
              />
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
}

interface CollectionManagementProps {
  collections: Collection[];
  refresh: () => Promise<void>;
}

function CollectionManagement({ collections, refresh }: CollectionManagementProps) {
  const { t } = useTranslation();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [titleRu, setTitleRu] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [description, setDescription] = useState('');
  const [descriptionRu, setDescriptionRu] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [category, setCategory] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [coverImagePreview, setCoverImagePreview] = useState('');
  const [editingCollectionId, setEditingCollectionId] = useState<string | null>(null);

  const handleCoverImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      setCoverImage('');
      setCoverImagePreview('');
      return;
    }

    // Preview
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setCoverImagePreview(result);
    };
    reader.readAsDataURL(file);

    // Upload file
    try {
      const uploadedUrl = await ApiService.uploadCollectionCover(file);
      setCoverImage(uploadedUrl);
    } catch (error) {
      console.error('Failed to upload cover image:', error);
      toast.error(t('uploadError'));
    }
  };

  const handleSaveCollection = async () => {
    if (!title.trim() || !description.trim() || !category.trim() || !coverImage.trim()) {
      toast.error(t('fillAllFields'));
      return;
    }

    const collectionData: NewCollection = {
      title,
      titleRu,
      titleEn,
      description,
      descriptionRu,
      descriptionEn,
      category,
      publishedAt: new Date().toISOString().split('T')[0],
      articleCount: 0,
      coverImage,
    };

    try {
      if (editingCollectionId) {
        await ApiService.updateCollection(editingCollectionId, collectionData);
        toast.success(t('collectionUpdated'));
      } else {
        await ApiService.createCollection(collectionData);
        toast.success(t('collectionCreated'));
      }
      setEditingCollectionId(null);
      setTitle('');
      setDescription('');
      setCategory('');
      setCoverImage('');
      setCoverImagePreview('');
      await refresh();
    } catch (error) {
      console.error('Save collection failed', error);
      toast.error(t('collectionSaveError'));
    }
  };

  const handleEditCollection = (collection: Collection) => {
    setEditingCollectionId(collection._id);
    setTitle(collection.title ?? collection.titleUz ?? '');
    setTitleRu(collection.titleRu ?? '');
    setTitleEn(collection.titleEn ?? '');
    setDescription(collection.description ?? collection.descriptionUz ?? '');
    setDescriptionRu(collection.descriptionRu ?? '');
    setDescriptionEn(collection.descriptionEn ?? '');
    setCategory(collection.category);
    setCoverImage(collection.coverImage ?? '');
    setCoverImagePreview(collection.coverImage ?? '');
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!id) {
      toast.error(t('collectionIdNotFound'));
      return;
    }

    if (!window.confirm(t('collectionDeleteConfirm'))) {
      return;
    }

    try {
      await ApiService.deleteCollection(id);
      toast.success(t('collectionDeleteSuccess'));
      await refresh();
    } catch (error) {
      console.error('Delete collection failed', error);
      toast.error(t('collectionDeleteError'));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">{t('manageCollections')}</h2>
        <Button onClick={() => {
          setEditingCollectionId(null);
          setTitle('');
          setDescription('');
          setCategory('');
          setCoverImage('');
          setCoverImagePreview('');
          setShowForm(!showForm);
        }} className="gap-2">
          <Plus className="w-4 h-4" />
          {t('newCollection')}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingCollectionId ? t('editCollection') : t('createCollection')}</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="collection-title-uz">{t('collectionTitleUz')}</Label>
                  <Input
                    id="collection-title-uz"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder={t('collectionTitleUzPlaceholder')}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="collection-title-ru">{t('collectionTitleRu')}</Label>
                  <Input
                    id="collection-title-ru"
                    value={titleRu}
                    onChange={(event) => setTitleRu(event.target.value)}
                    placeholder={t('collectionTitleRuPlaceholder')}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="collection-title-en">{t('collectionTitleEn')}</Label>
                  <Input
                    id="collection-title-en"
                    value={titleEn}
                    onChange={(event) => setTitleEn(event.target.value)}
                    placeholder={t('collectionTitleEnPlaceholder')}
                  />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="collection-description-uz">{t('collectionDescriptionUz')}</Label>
                  <Textarea
                    id="collection-description-uz"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder={t('collectionDescriptionUzPlaceholder')}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="collection-description-ru">{t('collectionDescriptionRu')}</Label>
                  <Textarea
                    id="collection-description-ru"
                    value={descriptionRu}
                    onChange={(event) => setDescriptionRu(event.target.value)}
                    placeholder={t('collectionDescriptionRuPlaceholder')}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="collection-description-en">{t('collectionDescriptionEn')}</Label>
                  <Textarea
                    id="collection-description-en"
                    value={descriptionEn}
                    onChange={(event) => setDescriptionEn(event.target.value)}
                    placeholder={t('collectionDescriptionEnPlaceholder')}
                    rows={3}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="collection-category">{t('category')}</Label>
                <Input
                  id="collection-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  placeholder={t('collectionCategoryPlaceholder')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="collection-cover-image">{t('coverImage')}</Label>
                <input
                  id="collection-cover-image"
                  type="file"
                  accept="image/*"
                  onChange={handleCoverImageChange}
                  className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-slate-900 file:text-white hover:file:bg-slate-700"
                />
                {coverImagePreview && (
                  <div className="mt-3">
                    <span className="text-sm text-muted-foreground">{t('previewLabel')}</span>
                    <img
                      src={coverImagePreview}
                      alt={t('coverImagePreviewAlt')}
                      className="mt-2 rounded-lg w-full h-40 object-cover"
                    />
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <Button type="button" onClick={handleSaveCollection}>
                  <Save className="w-4 h-4 mr-2" />
                  {editingCollectionId ? t('update') : t('save')}
                </Button>
                <Button type="button" variant="outline" onClick={() => {
                  setShowForm(false);
                  setEditingCollectionId(null);
                }}>
                  {t('cancel')}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4">
        {collections.map((collection) => (
          <Card key={collection._id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <CardTitle>{collection.title}</CardTitle>
                  <CardDescription>{collection.description}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditCollection(collection)}
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(collection._id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {collection.coverImage && (
                <div className="mb-4 rounded-lg overflow-hidden">
                  <img
                    src={collection.coverImage}
                    alt={`Cover for ${collection.title}`}
                    className="w-full h-48 object-cover"
                  />
                </div>
              )}
              <div className="flex gap-4 text-sm text-muted-foreground">
                <Badge variant="secondary">{collection.category}</Badge>
                <span>{collection.articleCount} {t('articles')}</span>
                <span>{new Date(collection.publishedAt).toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

interface ArticleManagementProps {
  collections: Collection[];
  articles: Article[];
  refresh: () => Promise<void>;
}

function ArticleManagement({ collections, articles, refresh }: ArticleManagementProps) {
  const { t } = useTranslation();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [titleRu, setTitleRu] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [abstractText, setAbstractText] = useState('');
  const [abstractRu, setAbstractRu] = useState('');
  const [abstractEn, setAbstractEn] = useState('');
  const [keywords, setKeywords] = useState('');
  const [authors, setAuthors] = useState('');
  const [doi, setDoi] = useState('');
  const [collectionId, setCollectionId] = useState('');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfFileName, setPdfFileName] = useState('');
  const [pdfDataUrl, setPdfDataUrl] = useState('');
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [existingPdfUrl, setExistingPdfUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handlePdfChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setPdfFile(null);
      setPdfFileName('');
      setPdfDataUrl('');
      setExistingPdfUrl('');
      return;
    }

    setPdfFile(file);
    setPdfFileName(file.name);
    setExistingPdfUrl('');

    // Upload file
    try {
      const uploadedUrl = await ApiService.uploadArticlePdf(file);
      setPdfDataUrl(uploadedUrl);
    } catch (error) {
      console.error('Failed to upload PDF:', error);
      toast.error(t('uploadError'));
    }
  };

  const handlePdfDrop = async (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0] ?? null;
    if (!file) {
      setPdfFile(null);
      setPdfFileName('');
      setPdfDataUrl('');
      setExistingPdfUrl('');
      return;
    }

    setPdfFile(file);
    setPdfFileName(file.name);
    setExistingPdfUrl('');

    // Upload file
    try {
      const uploadedUrl = await ApiService.uploadArticlePdf(file);
      setPdfDataUrl(uploadedUrl);
    } catch (error) {
      console.error('Failed to upload PDF:', error);
      toast.error(t('uploadError'));
    }
  };

  const handleSaveArticle = async () => {
    let pdfUrl = pdfDataUrl || existingPdfUrl;

    if (!title || !abstractText || !keywords || !authors || !doi || !collectionId || !pdfUrl) {
      toast.error(t('fillAllFieldsAndSelectPdf'));
      return;
    }

    const articleData: Partial<NewArticle> = {
      title,
      titleRu,
      titleEn,
      abstract: abstractText,
      abstractRu,
      abstractEn,
      keywords: keywords.split(',').map((keyword) => keyword.trim()),
      doi,
      pdfUrl,
      collectionId,
      authors: authors.split(',').map((name) => ({ name: name.trim(), affiliation: 'Unknown' })),
      publishedAt: new Date().toISOString().split('T')[0],
    };

    if (!editingArticleId) {
      articleData.views = 0;
    }

    try {
      if (editingArticleId) {
        await ApiService.updateArticle(editingArticleId, articleData);
        toast.success(t('articleUpdated'));
      } else {
        await ApiService.createArticle(articleData as NewArticle);
        toast.success(t('articleCreated'));
      }

      setShowForm(false);
      setEditingArticleId(null);
      setExistingPdfUrl('');
      setTitle('');
      setAbstractText('');
      setKeywords('');
      setAuthors('');
      setDoi('');
      setCollectionId('');
      setPdfFile(null);
      setPdfFileName('');
      setPdfDataUrl('');
      await refresh();
    } catch (error) {
      console.error('Save article failed', error);
      toast.error(t('articleSaveError'));
    }
  };

  const handleEditArticle = (article: Article) => {
    setEditingArticleId(article._id);
    setTitle(article.title ?? article.titleUz ?? '');
    setTitleRu(article.titleRu ?? '');
    setTitleEn(article.titleEn ?? '');
    setAbstractText(article.abstract ?? article.abstractUz ?? '');
    setAbstractRu(article.abstractRu ?? '');
    setAbstractEn(article.abstractEn ?? '');
    setKeywords(article.keywords.join(', '));
    setAuthors(article.authors.map((author) => author.name).join(', '));
    setDoi(article.doi);
    setCollectionId((article.collectionId as Collection)._id);
    setExistingPdfUrl(article.pdfUrl);
    setPdfFile(null);
    setPdfFileName(article.pdfUrl.split('/').pop() ?? t('pdfFile'));
    setPdfDataUrl(article.pdfUrl);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!id) {
      toast.error(t('articleIdNotFound'));
      return;
    }

    if (!window.confirm(t('articleDeleteConfirm'))) {
      return;
    }

    try {
      await ApiService.deleteArticle(id);
      toast.success(t('articleDeleteSuccess'));
      await refresh();
    } catch (error) {
      console.error('Delete article failed', error);
      toast.error(t('articleDeleteError'));        
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">{t('manageArticles')}</h2>
        <Button onClick={() => {
          setEditingArticleId(null);
          setExistingPdfUrl('');
          setPdfFile(null);
          setPdfFileName('');
          setPdfDataUrl('');
          setTitle('');
          setAbstractText('');
          setKeywords('');
          setAuthors('');
          setDoi('');
          setCollectionId('');
          setShowForm(!showForm);
        }} className="gap-2">
          <Plus className="w-4 h-4" />
          {t('newArticle')}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingArticleId ? t('editArticle') : t('addArticle')}</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="article-title-uz">{t('articleTitleUz')}</Label>
                  <Input
                    id="article-title-uz"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder={t('articleTitleUzPlaceholder')}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="article-title-ru">{t('articleTitleRu')}</Label>
                  <Input
                    id="article-title-ru"
                    value={titleRu}
                    onChange={(event) => setTitleRu(event.target.value)}
                    placeholder={t('articleTitleRuPlaceholder')}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="article-title-en">{t('articleTitleEn')}</Label>
                  <Input
                    id="article-title-en"
                    value={titleEn}
                    onChange={(event) => setTitleEn(event.target.value)}
                    placeholder={t('articleTitleEnPlaceholder')}
                  />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="article-abstract-uz">{t('articleAbstractUz')}</Label>
                  <Textarea
                    id="article-abstract-uz"
                    value={abstractText}
                    onChange={(event) => setAbstractText(event.target.value)}
                    placeholder={t('articleAbstractUzPlaceholder')}
                    rows={4}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="article-abstract-ru">{t('articleAbstractRu')}</Label>
                  <Textarea
                    id="article-abstract-ru"
                    value={abstractRu}
                    onChange={(event) => setAbstractRu(event.target.value)}
                    placeholder={t('articleAbstractRuPlaceholder')}
                    rows={4}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="article-abstract-en">{t('articleAbstractEn')}</Label>
                  <Textarea
                    id="article-abstract-en"
                    value={abstractEn}
                    onChange={(event) => setAbstractEn(event.target.value)}
                    placeholder={t('articleAbstractEnPlaceholder')}
                    rows={4}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="article-keywords">{t('keywords')}</Label>
                <Input
                  id="article-keywords"
                  value={keywords}
                  onChange={(event) => setKeywords(event.target.value)}
                  placeholder={t('articleKeywordsPlaceholder')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="article-authors">{t('authors')}</Label>
                <Input
                  id="article-authors"
                  value={authors}
                  onChange={(event) => setAuthors(event.target.value)}
                  placeholder={t('articleAuthorsPlaceholder')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="article-doi">{t('doiLabel')}</Label>
                <Input
                  id="article-doi"
                  value={doi}
                  onChange={(event) => setDoi(event.target.value)}
                  placeholder={t('doiPlaceholder')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="article-collection">{t('collections')}</Label>
                <select
                  id="article-collection"
                  value={collectionId}
                  onChange={(event) => setCollectionId(event.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="">{t('selectCollection')}</option>
                  {collections.map((col) => (
                    <option key={col._id} value={col._id}>
                      {col.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="article-pdf">{t('pdfFile')}</Label>
                <div
                  className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={handlePdfDrop}
                >
                  <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground mb-2">
                    {t('pdfDropArea')}
                  </p>
                  <Button type="button" variant="outline" size="sm" onClick={(event) => {
                    event.preventDefault();
                    fileInputRef.current?.click();
                  }}>
                    {t('selectFile')}
                  </Button>
                  {pdfFileName && (
                    <p className="text-sm text-muted-foreground mt-3">{t('selectedFile')}: {pdfFileName}</p>
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  id="article-pdf"
                  type="file"
                  accept="application/pdf"
                  onChange={handlePdfChange}
                  className="hidden"
                />
              </div>
              <div className="flex gap-2">
                <Button type="button" onClick={handleSaveArticle}>
                  <Save className="w-4 h-4 mr-2" />
                  {editingArticleId ? t('update') : t('save')}
                </Button>
                <Button type="button" variant="outline" onClick={() => {
                  setShowForm(false);
                  setEditingArticleId(null);
                  setExistingPdfUrl('');
                }}>
                  {t('cancel')}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4">
        {articles.slice(0, 5).map((article) => (
          <Card key={article._id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{article.title}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {article.abstract}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditArticle(article)}
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(article._id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                <Badge variant="outline">{t('doiLabel')} {article.doi}</Badge>
                <span>{article.authors.length} {t('authors')}</span>
                <span>{article.views} {t('views')}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
