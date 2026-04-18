import { BookOpen, User, LogOut, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const { isAuthenticated, logout } = useAuth();
  const { i18n, t } = useTranslation();

  const handleLogout = () => {
    logout();
    onNavigate('home');
  };

  const languages = [
    { code: 'uz', name: "O'zbek", flag: '🇺🇿' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
  ];

  const currentLang = languages.find((l) => l.code === i18n.language) ?? languages[0];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <BookOpen className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg hidden sm:inline">{t('platformName')}</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => onNavigate('home')}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                currentPage === 'home' ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {t('home')}
            </button>
            <button
              onClick={() => onNavigate('collections')}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                currentPage === 'collections' || currentPage === 'collection'
                  ? 'text-primary'
                  : 'text-muted-foreground'
              }`}
            >
              {t('collections')}
            </button>
            <button
              onClick={() => onNavigate('ethics')}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                currentPage === 'ethics' ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {t('publicationEthics')}
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Globe className="w-4 h-4" />
                  <span className="hidden sm:inline">
                    {currentLang?.flag} {currentLang?.name}
                  </span>
                  <span className="sm:hidden">{currentLang?.flag}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onSelect={() => i18n.changeLanguage(lang.code)}
                    className="cursor-pointer"
                  >
                    <span className="mr-2">{lang.flag}</span>
                    {lang.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Admin Button */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <User className="w-4 h-4" />
                    <span className="hidden sm:inline">{t('admin')}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={() => onNavigate('admin')}
                    className="cursor-pointer"
                  >
                    {t('adminPanel')}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" />
                    {t('logout')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate('login')}
                className="gap-2"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">{t('admin')}</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}