import {ArrowRight, CakeSlice, Phone, ShieldCheck, UtensilsCrossed, Users} from 'lucide-react';
import {
  ASSETS,
  BUSINESS,
  HIGHLIGHTS,
  MENU_ITEMS,
  REVIEWS,
  RoutePath,
} from '../data/businessData';
import {DietaryMark} from '../components/DietaryMark';
import {SmartImage} from '../components/SmartImage';

interface HomePageProps {
  onNavigate: (path: RoutePath, prefillItem?: string) => void;
}

const HIGHLIGHT_ICONS = [CakeSlice, UtensilsCrossed, Users, ShieldCheck];

export function HomePage({onNavigate}: HomePageProps) {
  const featuredItems = MENU_ITEMS.filter((item) => item.featured).slice(0, 6);

  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="mx-auto max-w-[1200px] px-4 pt-8 pb-10 sm:px-6 lg:pt-12 lg:pb-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] p-6 sm:p-10 lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
                {BUSINESS.shortAddress} · Bakery, Restaurant &amp; Catering
              </p>
              <h1
                className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#2B1A12] dark:text-[#F6EFE6]"
                style={{textWrap: 'balance'}}
              >
                {BUSINESS.name}
              </h1>
              <p className="mt-4 text-lg sm:text-xl font-medium leading-snug text-[#442C1E] dark:text-[#E5D7C6]">
                {BUSINESS.tagline}
              </p>
              <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-[#6B5347] dark:text-[#C4B4A5]">
                Your neighborhood destination in Chirki, Giridih for custom celebration cakes, hearty dine-in Indian and Indo-Chinese meals, and dependable wedding and party catering.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/menu')}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#2B1A12] dark:bg-[#D9945E] px-5 text-sm font-medium text-[#FAF6F1] dark:text-[#14100D] hover:bg-[#442C1E] dark:hover:bg-[#E4A573] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4693A]"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/catering')}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-[#D7C8B7] dark:border-[#46382E] bg-transparent px-5 text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6] hover:bg-[#F2EAE0] dark:hover:bg-[#2A211B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4693A]"
              >
                <span>Book for Events</span>
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#241B15] lg:col-span-6">
            <SmartImage
              src={ASSETS.heroFeast}
              alt="Shubham Cake House chocolate truffle celebration cake and traditional Indian dine-in meal spread"
              className="h-[300px] sm:h-[380px] w-full object-cover lg:h-full"
            />
          </div>
        </div>

        {/* Bento Highlights Strip */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx];
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] p-5 transition-colors hover:border-[#C8B29A] dark:hover:border-[#534135]"
              >
                <div>
                  <Icon className="h-5 w-5 text-[#B4693A] dark:text-[#D9945E]" aria-hidden="true" />
                  <h2 className="mt-3 text-base font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6B5347] dark:text-[#C4B4A5]">
                    {item.description}
                  </p>
                </div>
                <p className="mt-4 text-xs font-medium text-[#945229] dark:text-[#D9945E]">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Menu Bento Grid */}
      <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
              Bakery &amp; Kitchen Favorites
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
              Signature Cakes &amp; Full Meals
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/menu')}
            className="inline-flex h-10 items-center gap-1.5 text-sm font-medium text-[#945229] dark:text-[#D9945E] hover:text-[#2B1A12] dark:hover:text-[#F6EFE6] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>View Full Menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EFE5D8] dark:bg-[#271E19]">
                <SmartImage
                  src={item.image ?? ASSETS.heroFeast}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6B5347] dark:text-[#C4B4A5]">
                    <span className="truncate">{item.category}</span>
                    <DietaryMark isVeg={item.isVeg} />
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
                    {item.name}
                  </h3>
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
      </section>

      {/* Event Catering Spotlight Card */}
      <section className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:py-12">
        <div className="overflow-hidden rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713]">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-7 bg-[#241B15]">
              <SmartImage
                src={ASSETS.eventCatering}
                alt="Grand Indian wedding and birthday event catering setup with brass chafing dishes and multi-tier cake"
                className="h-[260px] sm:h-[340px] w-full object-cover lg:h-full"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
                  Event Catering &amp; Bulk Supply
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
                  Celebrate Grandly, Leave the Food to Us
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#6B5347] dark:text-[#C4B4A5]">
                  From custom multi-tier wedding cakes and dessert counters to full-course meal supply for birthdays, anniversaries, and community gatherings across Giridih.
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#442C1E] dark:text-[#E5D7C6]">
                  <li className="border-b border-[#EEE5DA] dark:border-[#2E241E] pb-2">
                    Weddings, Engagements &amp; Receptions
                  </li>
                  <li className="border-b border-[#EEE5DA] dark:border-[#2E241E] pb-2">
                    Birthday Parties &amp; Family Anniversaries
                  </li>
                  <li className="pb-1">
                    Bulk Packed Snacks, Pastries &amp; Full Meals
                  </li>
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/catering')}
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-[#2B1A12] dark:bg-[#D9945E] px-5 text-sm font-medium text-[#FAF6F1] dark:text-[#14100D] hover:bg-[#442C1E] dark:hover:bg-[#E4A573] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>View Packages</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-[#D7C8B7] dark:border-[#46382E] px-4 text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6] hover:bg-[#F2EAE0] dark:hover:bg-[#2A211B] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Grid */}
      <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
              Guest Stories · Editable Placeholders
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
              Loved by Families &amp; Hosts
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] p-6"
            >
              <div>
                <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
                  {review.note}
                </p>
                <blockquote className="mt-3 text-sm leading-relaxed text-[#442C1E] dark:text-[#E5D7C6]">
                  “{review.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-[#EEE5DA] dark:border-[#2E241E] pt-4">
                <div className="text-sm font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
                  {review.name}
                </div>
                <div className="mt-0.5 text-xs text-[#6B5347] dark:text-[#C4B4A5]">
                  {review.occasion}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
