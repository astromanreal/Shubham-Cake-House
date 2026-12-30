import {useMemo, useState} from 'react';
import {Coffee, CakeSlice, Flame, UtensilsCrossed} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  RoutePath,
} from '../data/businessData';
import {DietaryMark} from '../components/DietaryMark';
import {SmartImage} from '../components/SmartImage';

interface MenuPageProps {
  onNavigate: (path: RoutePath, prefillItem?: string) => void;
}

const TONE_CLASSES: Record<NonNullable<MenuItem['tone']>, string> = {
  chocolate: 'bg-[#3A2419] text-[#F6EFE6]',
  amber: 'bg-[#8F562F] text-[#FFFDFB]',
  rose: 'bg-[#6F382E] text-[#FAF3EC]',
  espresso: 'bg-[#261913] text-[#F2E6D9]',
  cream: 'bg-[#ECE0D1] dark:bg-[#2C221C] text-[#2B1A12] dark:text-[#F6EFE6]',
};

function MenuCardVisual({item}: {item: MenuItem}) {
  if (item.image) {
    return (
      <div className="aspect-[4/3] overflow-hidden bg-[#EFE5D8] dark:bg-[#271E19]">
        <SmartImage
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const tone = item.tone ?? 'cream';
  const Icon =
    item.category === 'Cold Drinks & Shakes'
      ? Coffee
      : item.category === 'Pastries & Bakery'
      ? CakeSlice
      : item.category === 'Chinese & Noodles'
      ? Flame
      : UtensilsCrossed;

  return (
    <div className={`flex aspect-[4/3] flex-col justify-between p-5 ${TONE_CLASSES[tone]}`}>
      <div className="flex items-center justify-between text-xs opacity-80">
        <span>{item.category}</span>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div>
        <p className="font-display text-2xl font-semibold leading-tight">{item.name}</p>
        <p className="mt-1 text-xs opacity-85">{item.serving}</p>
      </div>
    </div>
  );
}

export function MenuPage({onNavigate}: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All Items');
  const [vegOnly, setVegOnly] = useState(false);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'All Items' || item.category === activeCategory;
      const matchesVeg = !vegOnly || item.isVeg;
      return matchesCat && matchesVeg;
    });
  }, [activeCategory, vegOnly]);

  return (
    <div className="page-enter mx-auto max-w-[1200px] px-4 pt-10 pb-6 sm:px-6 lg:pt-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#E7DDD1] dark:border-[#2E241E] pb-6">
        <div>
          <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
            Freshly Baked &amp; Cooked to Order
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
            Our Menu
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#6B5347] dark:text-[#C4B4A5]">
            Explore custom celebration cakes, daily pastries, crisp snacks, Indo-Chinese plates, hearty Indian full meals, and chilled shakes. Prices shown in ₹ (INR) are editable placeholders.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setVegOnly((prev) => !prev)}
          aria-pressed={vegOnly}
          className={`inline-flex h-10 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            vegOnly
              ? 'border-[#1E7A3D] bg-[#EAF6EE] text-[#15572B] dark:border-[#4FB872] dark:bg-[#193021] dark:text-[#8BE0A6]'
              : 'border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] text-[#2B1A12] dark:text-[#F6EFE6] hover:bg-[#F2EAE0] dark:hover:bg-[#2A211B]'
          }`}
        >
          <span
            aria-hidden="true"
            className="inline-flex h-3 w-3 items-center justify-center border border-[#1E7A3D] dark:border-[#4FB872]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#1E7A3D] dark:bg-[#4FB872]" />
          </span>
          <span>Veg Only</span>
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Menu categories"
        className="mb-8 flex flex-wrap gap-2"
      >
        {MENU_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`h-10 rounded-md px-3.5 text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-[#2B1A12] dark:bg-[#D9945E] text-[#FAF6F1] dark:text-[#14100D]'
                  : 'border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] text-[#6B5347] dark:text-[#C4B4A5] hover:text-[#2B1A12] dark:hover:text-[#F6EFE6] hover:border-[#C8B29A] dark:hover:border-[#534135]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="mb-5 text-xs text-[#6B5347] dark:text-[#B5A291] tabular-nums">
        Showing {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
        {activeCategory !== 'All Items' ? ` in ${activeCategory}` : ''}
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] p-10 text-center">
          <p className="font-display text-xl text-[#2B1A12] dark:text-[#F6EFE6]">
            No matching dishes found.
          </p>
          <p className="mt-2 text-sm text-[#6B5347] dark:text-[#C4B4A5]">
            Try switching categories or turning off the Veg Only filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All Items');
              setVegOnly(false);
            }}
            className="mt-5 inline-flex h-10 items-center rounded-md bg-[#2B1A12] dark:bg-[#D9945E] px-4 text-sm font-medium text-[#FAF6F1] dark:text-[#14100D] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <MenuCardVisual item={item} />
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6B5347] dark:text-[#C4B4A5]">
                    <span className="truncate">{item.category}</span>
                    <DietaryMark isVeg={item.isVeg} />
                  </div>
                  <h2 className="mt-2 font-display text-xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
                    {item.name}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6B5347] dark:text-[#C4B4A5]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#EEE5DA] dark:border-[#2E241E] pt-4">
                  <div>
                    <span className="text-base font-semibold text-[#2B1A12] dark:text-[#F6EFE6] tabular-nums">
                      {item.price}
                    </span>
                    <span className="ml-2 text-xs text-[#6B5347] dark:text-[#B5A291]">
                      · {item.serving}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact', item.name)}
                    className="text-xs font-medium text-[#945229] dark:text-[#D9945E] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    Order Inquiry
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
