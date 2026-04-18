const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export function buildAssetUrl(url: string) {
  if (!url) return url;
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  return `${API_BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export interface Author {
  _id: string;
  name: string;
  affiliation: string;
}

export interface Collection {
  _id: string;
  title: string;
  titleUz?: string;
  titleRu?: string;
  titleEn?: string;
  description: string;
  descriptionUz?: string;
  descriptionRu?: string;
  descriptionEn?: string;
  category: string;
  publishedAt: string;
  articleCount: number;
  coverImage?: string;
}

export interface Article {
  _id: string;
  title: string;
  titleUz?: string;
  titleRu?: string;
  titleEn?: string;
  abstract: string;
  abstractUz?: string;
  abstractRu?: string;
  abstractEn?: string;
  keywords: string[];
  doi: string;
  pdfUrl: string;
  collectionId: Collection;
  authors: Author[];
  publishedAt: string;
  views: number;
}

export interface NewCollection {
  title: string;
  titleUz?: string;
  titleRu?: string;
  titleEn?: string;
  description: string;
  descriptionUz?: string;
  descriptionRu?: string;
  descriptionEn?: string;
  category: string;
  publishedAt: string;
  articleCount: number;
  coverImage?: string;
}

export interface NewArticle {
  title: string;
  titleUz?: string;
  titleRu?: string;
  titleEn?: string;
  abstract: string;
  abstractUz?: string;
  abstractRu?: string;
  abstractEn?: string;
  keywords: string[];
  doi: string;
  pdfUrl: string;
  collectionId: string;
  authors: Author[];
  publishedAt: string;
  views: number;
}

export class ApiService {
  static buildUrl(path: string, lang?: string) {
    return lang ? `${path}${path.includes('?') ? '&' : '?'}lang=${lang}` : path;
  }

  static async fetchCollections(lang?: string): Promise<Collection[]> {
    const response = await fetch(this.buildUrl(`${API_BASE_URL}/collections`, lang));
    if (!response.ok) {
      throw new Error('Failed to fetch collections');
    }
    return response.json();
  }

  static async fetchArticles(lang?: string): Promise<Article[]> {
    const response = await fetch(this.buildUrl(`${API_BASE_URL}/articles`, lang));
    if (!response.ok) {
      throw new Error('Failed to fetch articles');
    }
    return response.json();
  }

  static async fetchPopularArticles(limit: number = 3, lang?: string): Promise<Article[]> {
    const response = await fetch(this.buildUrl(`${API_BASE_URL}/articles/popular?limit=${limit}`, lang));
    if (!response.ok) {
      throw new Error('Failed to fetch popular articles');
    }
    return response.json();
  }

  static async fetchRecentArticles(limit: number = 6, lang?: string): Promise<Article[]> {
    const response = await fetch(this.buildUrl(`${API_BASE_URL}/articles/recent?limit=${limit}`, lang));
    if (!response.ok) {
      throw new Error('Failed to fetch recent articles');
    }
    return response.json();
  }

  static async fetchArticlesCount(): Promise<number> {
    const response = await fetch(`${API_BASE_URL}/articles/count`);
    if (!response.ok) {
      throw new Error('Failed to fetch articles count');
    }
    const data = await response.json();
    return data.count;
  }

  static async fetchArticle(id: string, lang?: string): Promise<Article> {
    const response = await fetch(this.buildUrl(`${API_BASE_URL}/articles/${id}`, lang));
    if (!response.ok) {
      throw new Error('Failed to fetch article');
    }
    return response.json();
  }

  static async fetchCollection(id: string, lang?: string): Promise<Collection> {
    const response = await fetch(this.buildUrl(`${API_BASE_URL}/collections/${id}`, lang));
    if (!response.ok) {
      throw new Error('Failed to fetch collection');
    }
    return response.json();
  }

  static async fetchArticlesByCollection(collectionId: string, lang?: string): Promise<Article[]> {
    const response = await fetch(this.buildUrl(`${API_BASE_URL}/articles/collection/${collectionId}`, lang));
    if (!response.ok) {
      throw new Error('Failed to fetch articles by collection');
    }
    return response.json();
  }

  static async fetchAuthorsCount(): Promise<number> {
    const response = await fetch(`${API_BASE_URL}/authors/count`);
    if (!response.ok) {
      throw new Error('Failed to fetch authors count');
    }
    const data = await response.json();
    return data.count;
  }

  static async createCollection(collection: NewCollection): Promise<Collection> {
    const response = await fetch(`${API_BASE_URL}/collections`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(collection),
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || 'Failed to create collection');
    }
    return response.json();
  }

  static async uploadCollectionCover(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('coverImage', file);
    const response = await fetch(`${API_BASE_URL}/collections/upload-cover`, {
      method: 'POST',
      body: formData,
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || 'Failed to upload cover image');
    }
    const data = await response.json();
    if (!data?.url) {
      throw new Error('Upload response did not include a URL');
    }
    return buildAssetUrl(data.url);
  }

  static async updateCollection(id: string, collection: Partial<NewCollection>): Promise<Collection> {
    if (!id) {
      throw new Error('Collection ID is required');
    }
    const response = await fetch(`${API_BASE_URL}/collections/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(collection),
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || 'Failed to update collection');
    }
    return response.json();
  }

  static async deleteCollection(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/collections/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete collection');
    }
  }

  static async createArticle(article: NewArticle): Promise<Article> {
    const response = await fetch(`${API_BASE_URL}/articles`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(article),
    });
    if (!response.ok) {
      throw new Error('Failed to create article');
    }
    return response.json();
  }

  static async uploadArticlePdf(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('pdf', file);
    const response = await fetch(`${API_BASE_URL}/articles/upload-pdf`, {
      method: 'POST',
      body: formData,
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || 'Failed to upload PDF');
    }
    const data = await response.json();
    if (!data?.url) {
      throw new Error('Upload response did not include a URL');
    }
    return buildAssetUrl(data.url);
  }

  static async updateArticle(id: string, article: Partial<NewArticle>): Promise<Article> {
    if (!id) {
      throw new Error('Article ID is required');
    }
    const response = await fetch(`${API_BASE_URL}/articles/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(article),
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Failed to update article');
    }
    return response.json();
  }

  static async deleteArticle(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/articles/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || 'Failed to delete article');
    }
  }

  static async incrementArticleViews(id: string): Promise<Article> {
    const response = await fetch(`${API_BASE_URL}/articles/${id}/views`, {
      method: 'PUT',
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || 'Failed to increment article views');
    }
    return response.json();
  }

  static async searchArticles(query: string, lang?: string): Promise<Article[]> {
    const response = await fetch(this.buildUrl(`${API_BASE_URL}/articles/search?q=${encodeURIComponent(query)}`, lang));
    if (!response.ok) {
      throw new Error('Failed to search articles');
    }
    return response.json();
  }
}