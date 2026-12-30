import {FormEvent, useState} from 'react';
import {CheckCircle2, MessageCircle, Phone, Users, CalendarDays, UtensilsCrossed, Award} from 'lucide-react';
import {ASSETS, BUSINESS, CATERING_PACKAGES} from '../data/businessData';
import {SmartImage} from '../components/SmartImage';

interface QuoteFormData {
  name: string;
  phone: string;
  eventType: string;
  guestCount: string;
  eventDate: string;
  requirements: string;
}

const INITIAL_FORM: QuoteFormData = {
  name: '',
  phone: '',
  eventType: 'Wedding / Reception',
  guestCount: '100',
  eventDate: '',
  requirements: '',
};

const EVENT_TYPES = [
  'Wedding / Reception',
  'Birthday Party',
  'Anniversary Celebration',
  'Corporate / Office Event',
  'Family Gathering / Puja Feast',
  'Custom Bulk Bakery Order',
];

const REASONS = [
  {
    icon: Users,
    title: 'Small Parties to Grand Weddings',
    text: 'Flexible scaling from 20-guest birthday gatherings to 1,000+ plate wedding and community feasts.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Bakery & Full Meals Together',
    text: 'One trusted kitchen for your multi-tier cake, dessert counter, starters, and hot main-course buffet.',
  },
  {
    icon: CalendarDays,
    title: 'On-Time Venue Coordination',
    text: 'Punctual delivery and organized setup across Chirki and surrounding areas of Giridih district.',
  },
  {
    icon: Award,
    title: 'Fresh, Hygienic Preparation',
    text: 'Every batch is prepared fresh to match your flavor preferences, spice level, and vegetarian or mixed menu.',
  },
];

export function CateringPage() {
  const [form, setForm] = useState<QuoteFormData>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState<QuoteFormData | null>(null);

  const handleSelectPackage = (pkgTitle: string) => {
    setForm((prev) => ({
      ...prev,
      requirements: prev.requirements
        ? prev.requirements
        : `Interested in the ${pkgTitle} package.`,
    }));
    const formEl = document.getElementById('catering-quote-form');
    if (formEl) {
      formEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted({...form});
  };

  const buildWhatsAppUrl = (data: QuoteFormData) => {
    const text = `Hello ${BUSINESS.name}, I would like a catering quote.%0AName: ${encodeURIComponent(
      data.name
    )}%0APhone: ${encodeURIComponent(data.phone)}%0AEvent: ${encodeURIComponent(
      data.eventType
    )}%0AGuests: ${encodeURIComponent(data.guestCount)}%0ADate: ${encodeURIComponent(
      data.eventDate || 'Flexible'
    )}%0ARequirements: ${encodeURIComponent(data.requirements || 'Please share menu options')}`;
    return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
  };

  return (
    <div className="page-enter">
      {/* Hero Banner */}
      <section className="mx-auto max-w-[1200px] px-4 pt-10 pb-8 sm:px-6 lg:pt-14">
        <div className="overflow-hidden rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713]">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
              <div>
                <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
                  Event Catering &amp; Bulk Orders
                </p>
                <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold leading-[1.08] text-[#2B1A12] dark:text-[#F6EFE6]">
                  Grand Catering &amp; Bulk Supply
                </h1>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#6B5347] dark:text-[#C4B4A5]">
                  Partner with {BUSINESS.name} for reliable wedding buffets, birthday party combos, corporate snack boxes, and custom celebration cakes across Chirki, Giridih.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#catering-quote-form"
                  className="inline-flex h-11 items-center rounded-md bg-[#2B1A12] dark:bg-[#D9945E] px-5 text-sm font-medium text-[#FAF6F1] dark:text-[#14100D] hover:bg-[#442C1E] dark:hover:bg-[#E4A573] transition-colors whitespace-nowrap"
                >
                  Request Catering Quote
                </a>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-[#D7C8B7] dark:border-[#46382E] px-4 text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6] hover:bg-[#F2EAE0] dark:hover:bg-[#2A211B] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call for Booking</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#241B15]">
              <SmartImage
                src={ASSETS.eventCatering}
                alt="Event catering banquet setup by Shubham Cake House"
                className="h-[260px] sm:h-[340px] w-full object-cover lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({icon: Icon, title, text}) => (
            <div
              key={title}
              className="rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] p-5"
            >
              <Icon className="h-5 w-5 text-[#B4693A] dark:text-[#D9945E]" aria-hidden="true" />
              <h2 className="mt-3 text-base font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
                {title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6B5347] dark:text-[#C4B4A5]">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Catering Packages Grid */}
      <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-14">
        <div className="mb-8">
          <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
            Flexible Event Menus · Editable Placeholders
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
            Catering Packages
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CATERING_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="flex flex-col overflow-hidden rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713]"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#241B15]">
                <SmartImage
                  src={pkg.image}
                  alt={pkg.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
                      {pkg.title}
                    </h3>
                    <span className="text-base font-semibold text-[#945229] dark:text-[#D9945E] tabular-nums">
                      {pkg.priceRange}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#6B5347] dark:text-[#C4B4A5]">
                    {pkg.subtitle}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-[#442C1E] dark:text-[#E5D7C6]">
                    {pkg.includes.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 border-b border-[#EEE5DA] dark:border-[#2E241E] pb-2 last:border-b-0"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B4693A] dark:text-[#D9945E]"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectPackage(pkg.title)}
                    className="inline-flex h-10 w-full items-center justify-center rounded-md border border-[#D7C8B7] dark:border-[#46382E] bg-[#FAF6F1] dark:bg-[#261D18] text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6] hover:bg-[#2B1A12] hover:text-[#FAF6F1] dark:hover:bg-[#D9945E] dark:hover:text-[#14100D] transition-colors cursor-pointer"
                  >
                    Inquire About This Package
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Request Catering Quote Form */}
      <section
        id="catering-quote-form"
        className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:py-12 scroll-mt-24"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4 rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#F4ECE2] dark:bg-[#1E1713] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
                Fast Response
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
                Request a Catering Quote
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6B5347] dark:text-[#C4B4A5]">
                Share your event date, guest count, and preferred dishes or cake theme. We will prepare a tailored estimate for your celebration.
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-[#E1D5C6] dark:border-[#2E241E] pt-6 text-sm text-[#442C1E] dark:text-[#E5D7C6]">
              <div>
                <div className="text-xs text-[#6B5347] dark:text-[#B5A291]">Direct Phone</div>
                <a
                  href={BUSINESS.phoneHref}
                  className="mt-0.5 inline-block font-medium hover:text-[#945229] dark:hover:text-[#D9945E] underline underline-offset-4"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
              <div>
                <div className="text-xs text-[#6B5347] dark:text-[#B5A291]">Service Area</div>
                <p className="mt-0.5 font-medium">{BUSINESS.address} &amp; nearby Giridih areas</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] p-6 sm:p-8">
            {submitted ? (
              <div className="py-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF6EE] text-[#1E7A3D] dark:bg-[#1A3323] dark:text-[#66D18B]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
                  Quote Request Ready
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#6B5347] dark:text-[#C4B4A5]">
                  Thank you, <strong className="text-[#2B1A12] dark:text-[#F6EFE6]">{submitted.name}</strong>. Your catering inquiry for <strong className="text-[#2B1A12] dark:text-[#F6EFE6]">{submitted.eventType}</strong> ({submitted.guestCount} guests{submitted.eventDate ? ` on ${submitted.eventDate}` : ''}) has been prepared. Send it instantly on WhatsApp or call us directly to confirm availability.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(submitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-md bg-[#2B1A12] dark:bg-[#D9945E] px-5 text-sm font-medium text-[#FAF6F1] dark:text-[#14100D] hover:bg-[#442C1E] dark:hover:bg-[#E4A573] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="inline-flex h-11 items-center rounded-md border border-[#D7C8B7] dark:border-[#46382E] px-5 text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6] hover:bg-[#F2EAE0] dark:hover:bg-[#2A211B] transition-colors cursor-pointer"
                  >
                    Edit Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cat-name" className="block text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6]">
                    Full Name
                  </label>
                  <input
                    id="cat-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({...form, name: e.target.value})}
                    placeholder="e.g. Amit Kumar"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#D7C8B7] dark:border-[#3F332B] bg-[#FAF6F1] dark:bg-[#14100D] px-3.5 text-sm text-[#2B1A12] dark:text-[#F6EFE6] placeholder:text-[#8E7769] focus:border-[#B4693A] dark:focus:border-[#D9945E] focus:outline-none focus:ring-2 focus:ring-[#B4693A]/20"
                  />
                </div>

                <div>
                  <label htmlFor="cat-phone" className="block text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6]">
                    Phone Number
                  </label>
                  <input
                    id="cat-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({...form, phone: e.target.value})}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#D7C8B7] dark:border-[#3F332B] bg-[#FAF6F1] dark:bg-[#14100D] px-3.5 text-sm text-[#2B1A12] dark:text-[#F6EFE6] placeholder:text-[#8E7769] focus:border-[#B4693A] dark:focus:border-[#D9945E] focus:outline-none focus:ring-2 focus:ring-[#B4693A]/20"
                  />
                </div>

                <div>
                  <label htmlFor="cat-type" className="block text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6]">
                    Event Type
                  </label>
                  <select
                    id="cat-type"
                    value={form.eventType}
                    onChange={(e) => setForm({...form, eventType: e.target.value})}
                    className="mt-1.5 h-11 w-full rounded-md border border-[#D7C8B7] dark:border-[#3F332B] bg-[#FAF6F1] dark:bg-[#14100D] px-3.5 text-sm text-[#2B1A12] dark:text-[#F6EFE6] focus:border-[#B4693A] dark:focus:border-[#D9945E] focus:outline-none focus:ring-2 focus:ring-[#B4693A]/20"
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="cat-guests" className="block text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6]">
                      Guest Count
                    </label>
                    <input
                      id="cat-guests"
                      type="number"
                      min={10}
                      max={5000}
                      required
                      value={form.guestCount}
                      onChange={(e) => setForm({...form, guestCount: e.target.value})}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#D7C8B7] dark:border-[#3F332B] bg-[#FAF6F1] dark:bg-[#14100D] px-3.5 text-sm text-[#2B1A12] dark:text-[#F6EFE6] tabular-nums focus:border-[#B4693A] dark:focus:border-[#D9945E] focus:outline-none focus:ring-2 focus:ring-[#B4693A]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="cat-date" className="block text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6]">
                      Event Date
                    </label>
                    <input
                      id="cat-date"
                      type="date"
                      value={form.eventDate}
                      onChange={(e) => setForm({...form, eventDate: e.target.value})}
                      className="mt-1.5 h-11 w-full rounded-md border border-[#D7C8B7] dark:border-[#3F332B] bg-[#FAF6F1] dark:bg-[#14100D] px-3 text-sm text-[#2B1A12] dark:text-[#F6EFE6] focus:border-[#B4693A] dark:focus:border-[#D9945E] focus:outline-none focus:ring-2 focus:ring-[#B4693A]/20"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="cat-req" className="block text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6]">
                    Requirements &amp; Menu Preferences
                  </label>
                  <textarea
                    id="cat-req"
                    rows={4}
                    value={form.requirements}
                    onChange={(e) => setForm({...form, requirements: e.target.value})}
                    placeholder="Mention cake weight/theme, vegetarian or non-veg dishes, venue location in Giridih, or serving preferences..."
                    className="mt-1.5 w-full rounded-md border border-[#D7C8B7] dark:border-[#3F332B] bg-[#FAF6F1] dark:bg-[#14100D] p-3.5 text-sm text-[#2B1A12] dark:text-[#F6EFE6] placeholder:text-[#8E7769] focus:border-[#B4693A] dark:focus:border-[#D9945E] focus:outline-none focus:ring-2 focus:ring-[#B4693A]/20"
                  />
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-md bg-[#2B1A12] dark:bg-[#D9945E] px-6 text-sm font-medium text-[#FAF6F1] dark:text-[#14100D] hover:bg-[#442C1E] dark:hover:bg-[#E4A573] transition-colors cursor-pointer"
                  >
                    Submit Quote Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
