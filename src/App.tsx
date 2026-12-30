import {useCallback, useEffect, useState} from 'react';
import {RoutePath} from './data/businessData';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';
import {MenuPage} from './pages/MenuPage';
import {CateringPage} from './pages/CateringPage';
import {GalleryPage} from './pages/GalleryPage';
import {ContactPage} from './pages/ContactPage';

const VALID_ROUTES: RoutePath[] = ['/', '/menu', '/catering', '/gallery', '/contact'];

function resolveRoute(pathname: string): RoutePath {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(normalized as RoutePath) ? (normalized as RoutePath) : '/';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<RoutePath>(() =>
    resolveRoute(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [prefillItem, setPrefillItem] = useState<string | undefined>(undefined);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    const handlePopState = () => {
      setActiveRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((path: RoutePath, item?: string) => {
    setPrefillItem(item);
    setActiveRoute(path);
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('sch-theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors in restricted contexts
      }
      return next;
    });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F1] text-[#2B1A12] dark:bg-[#14100D] dark:text-[#F6EFE6] transition-colors duration-200">
      <Navbar
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      <main className="flex-1">
        {activeRoute === '/' && <HomePage onNavigate={handleNavigate} />}
        {activeRoute === '/menu' && <MenuPage onNavigate={handleNavigate} />}
        {activeRoute === '/catering' && <CateringPage />}
        {activeRoute === '/gallery' && <GalleryPage />}
        {activeRoute === '/contact' && <ContactPage prefillItem={prefillItem} />}
      </main>

      <Footer activeRoute={activeRoute} onNavigate={handleNavigate} />
    </div>
  );
}
