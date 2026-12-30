import {useEffect, useMemo, useState} from 'react';
import {ChevronLeft, ChevronRight, UserRound, X} from 'lucide-react';
import {
  BUSINESS,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
} from '../data/businessData';
import {SmartImage} from '../components/SmartImage';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div className="page-enter mx-auto max-w-[1200px] px-4 pt-10 pb-6 sm:px-6 lg:pt-14">
      <div className="mb-10 border-b border-[#E7DDD1] dark:border-[#2E241E] pb-6">
        <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
          Our Craft &amp; Story
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-5xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
          Gallery &amp; Owner
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#6B5347] dark:text-[#C4B4A5]">
          Meet the people behind {BUSINESS.name} and explore our custom designer cakes, dine-in meals, bakery counter, and event catering displays.
        </p>
      </div>

      {/* Meet the Owner Bento Card */}
      <section className="mb-14 overflow-hidden rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713]">
        <div className="grid grid-cols-1 md:grid-cols-12 md:items-stretch">
          {/* Owner Photo Placeholder Card */}
          <div className="flex flex-col items-center justify-center bg-[#EFE5D8] dark:bg-[#271E19] p-8 text-center md:col-span-4 border-b md:border-b-0 md:border-r border-[#E7DDD1] dark:border-[#352A23]">
            <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border border-[#D4C2AE] dark:border-[#493A30] bg-[#FFFDFB] dark:bg-[#1E1713]">
              <UserRound className="h-12 w-12 text-[#B4693A] dark:text-[#D9945E]" aria-hidden="true" />
              <span className="mt-1 font-display text-sm font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
                {BUSINESS.owner.initials}
              </span>
            </div>
            <p className="mt-4 text-xs font-medium text-[#6B5347] dark:text-[#C4B4A5]">
              Owner Photo Placeholder
            </p>
            <p className="mt-1 text-xs text-[#8E7769] dark:text-[#A39180]">
              Replace with portrait photo
            </p>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-10 md:col-span-8">
            <div>
              <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
                Meet the Owner
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
                {BUSINESS.owner.name}
              </h2>
              <p className="mt-1 text-sm text-[#6B5347] dark:text-[#C4B4A5]">
                {BUSINESS.owner.role}
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#442C1E] dark:text-[#E5D7C6]">
                {BUSINESS.owner.story}
              </p>
            </div>

            <blockquote className="mt-6 border-t border-[#EEE5DA] dark:border-[#2E241E] pt-5 font-display text-lg italic text-[#2B1A12] dark:text-[#F6EFE6]">
              “{BUSINESS.owner.quote}”
            </blockquote>
          </div>
        </div>
      </section>

      {/* Gallery Filter Tabs */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Gallery categories" className="flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`h-10 rounded-md px-3.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#2B1A12] dark:bg-[#D9945E] text-[#FAF6F1] dark:text-[#14100D]'
                    : 'border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] text-[#6B5347] dark:text-[#C4B4A5] hover:text-[#2B1A12] dark:hover:text-[#F6EFE6]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-[#6B5347] dark:text-[#B5A291]">
          Click any photo to view full size
        </p>
      </div>

      {/* Bento Photo Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className={`group flex flex-col overflow-hidden rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4693A] ${
              item.spanWide && activeCategory === 'All' ? 'lg:col-span-2' : ''
            }`}
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#241B15]">
              <SmartImage
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-4 sm:p-5">
              <p className="text-xs text-[#945229] dark:text-[#D9945E]">{item.category}</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-[#6B5347] dark:text-[#C4B4A5]">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-lg bg-[#1E1713] border border-[#3F332B] text-[#F6EFE6]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#352A23] px-5 py-3">
              <div className="min-w-0">
                <p className="text-xs text-[#D9945E]">{activePhoto.category}</p>
                <h3 className="truncate font-display text-lg font-semibold">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#46382E] hover:bg-[#2E241E] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-black">
              <SmartImage
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[65vh] w-full object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm text-[#C4B4A5]">
              <span>{activePhoto.caption}</span>
              <span className="text-xs tabular-nums">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
