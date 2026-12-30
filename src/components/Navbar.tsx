import {useEffect, useState} from 'react';
import {Menu, Moon, Sun, X} from 'lucide-react';
import {BUSINESS, NAV_LINKS, RoutePath} from '../data/businessData';

interface NavbarProps {
  activeRoute: RoutePath;
  onNavigate: (path: RoutePath) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({activeRoute, onNavigate, isDark, onToggleTheme}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [activeRoute]);

  const handleNavClick = (path: RoutePath) => {
    onNavigate(path);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7DDD1] dark:border-[#2E241E] bg-[#FAF6F1]/95 dark:bg-[#14100D]/95 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('/');
          }}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#2B1A12] dark:text-[#F6EFE6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4693A] rounded-sm"
        >
          {BUSINESS.name}
        </a>

        {/* Zone 2: Concise single-line page links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeRoute === link.path;
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.path);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4693A] rounded-sm ${
                  isActive
                    ? 'text-[#945229] dark:text-[#D9945E]'
                    : 'text-[#6B5347] hover:text-[#2B1A12] dark:text-[#C4B4A5] dark:hover:text-[#F6EFE6]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#B4693A] dark:bg-[#D9945E]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] text-[#2B1A12] dark:text-[#F6EFE6] hover:bg-[#F2EAE0] dark:hover:bg-[#2A211B] transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4693A]"
          >
            {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('/catering')}
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-md bg-[#2B1A12] dark:bg-[#D9945E] px-4 text-sm font-medium text-[#FAF6F1] dark:text-[#14100D] hover:bg-[#442C1E] dark:hover:bg-[#E4A573] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4693A]"
          >
            Book Catering
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-md border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] text-[#2B1A12] dark:text-[#F6EFE6] hover:bg-[#F2EAE0] dark:hover:bg-[#2A211B] transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4693A]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E7DDD1] dark:border-[#2E241E] bg-[#FAF6F1] dark:bg-[#14100D] px-4 py-4"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeRoute === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.path);
                  }}
                  className={`flex h-11 items-center justify-between rounded-md px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F2EAE0] dark:bg-[#251C17] text-[#945229] dark:text-[#D9945E]'
                      : 'text-[#2B1A12] dark:text-[#F6EFE6] hover:bg-[#F2EAE0]/70 dark:hover:bg-[#1E1713]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('/catering')}
              className="mt-3 flex h-11 w-full items-center justify-center rounded-md bg-[#2B1A12] dark:bg-[#D9945E] px-4 text-sm font-medium text-[#FAF6F1] dark:text-[#14100D]"
            >
              Order / Book Catering
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
