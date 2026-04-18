import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CollectionsPage } from './pages/CollectionsPage';
import { CollectionDetailPage } from './pages/CollectionDetailPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { AdminPage } from './pages/AdminPage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { LoginPage } from './pages/LoginPage';
import { PublicationEthicsPage } from './pages/PublicationEthicsPage';
import { Toaster } from './components/ui/sonner';

type Page = 'home' | 'collections' | 'collection' | 'article' | 'admin' | 'search' | 'login' | 'ethics';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedId, setSelectedId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { isAuthenticated } = useAuth();

  const handleNavigate = (page: string, id?: string) => {
    // Protect admin page
    if (page === 'admin' && !isAuthenticated) {
      setCurrentPage('login');
      return;
    }

    setCurrentPage(page as Page);
    if (id) {
      setSelectedId(id);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (query: string) => {
    if (query.trim()) {
      setSearchQuery(query);
      setCurrentPage('search');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLoginSuccess = () => {
    setCurrentPage('admin');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} onSearch={handleSearch} />;
      case 'collections':
        return <CollectionsPage onNavigate={handleNavigate} />;
      case 'collection':
        return (
          <CollectionDetailPage collectionId={selectedId} onNavigate={handleNavigate} />
        );
      case 'article':
        return <ArticleDetailPage articleId={selectedId} onNavigate={handleNavigate} />;
      case 'admin':
        return isAuthenticated ? (
          <AdminPage onNavigate={handleNavigate} />
        ) : (
          <LoginPage onLoginSuccess={handleLoginSuccess} />
        );
      case 'login':
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
      case 'search':
        return (
          <SearchResultsPage initialQuery={searchQuery} onNavigate={handleNavigate} />
        );
      case 'ethics':
        return <PublicationEthicsPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} onSearch={handleSearch} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}