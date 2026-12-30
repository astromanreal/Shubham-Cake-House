import {FormEvent, useEffect, useState} from 'react';
import {CheckCircle2, Clock, ExternalLink, MapPin, MessageCircle, Phone} from 'lucide-react';
import {BUSINESS} from '../data/businessData';
import {SatelliteMap} from '../components/SatelliteMap';

interface ContactPageProps {
  prefillItem?: string;
}

interface InquiryFormData {
  inquiryType: string;
  name: string;
  phone: string;
  preferredDate: string;
  message: string;
}

export function ContactPage({prefillItem}: ContactPageProps) {
  const [form, setForm] = useState<InquiryFormData>({
    inquiryType: prefillItem ? 'Custom Cake / Food Order' : 'Table Booking',
    name: '',
    phone: '',
    preferredDate: '',
    message: prefillItem ? `I would like to inquire about ordering: ${prefillItem}.` : '',
  });
  const [submitted, setSubmitted] = useState<InquiryFormData | null>(null);

  useEffect(() => {
    if (prefillItem) {
      setForm((prev) => ({
        ...prev,
        inquiryType: 'Custom Cake / Food Order',
        message: `I would like to inquire about ordering: ${prefillItem}.`,
      }));
      setSubmitted(null);
    }
  }, [prefillItem]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted({...form});
  };

  const buildWhatsAppUrl = (data: InquiryFormData) => {
    const text = `Hello ${BUSINESS.name},%0AType: ${encodeURIComponent(
      data.inquiryType
    )}%0AName: ${encodeURIComponent(data.name)}%0APhone: ${encodeURIComponent(
      data.phone
    )}%0ADate/Time: ${encodeURIComponent(data.preferredDate || 'Not specified')}%0AMessage: ${encodeURIComponent(
      data.message
    )}`;
    return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
  };

  return (
    <div className="page-enter mx-auto max-w-[1200px] px-4 pt-10 pb-6 sm:px-6 lg:pt-14">
      <div className="mb-8 border-b border-[#E7DDD1] dark:border-[#2E241E] pb-6">
        <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
          Chirki, Giridih · Jharkhand 825108
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-5xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
          Contact &amp; Location
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#6B5347] dark:text-[#C4B4A5]">
          Visit us in person, call to place a custom cake order, or reserve a table for your family dinner. Use the extra zoomed-in satellite map below to pinpoint our exact entrance.
        </p>
      </div>

      {/* Contact Details Bento Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3 mb-10">
        <div className="flex flex-col justify-between rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] p-6">
          <div>
            <MapPin className="h-5 w-5 text-[#B4693A] dark:text-[#D9945E]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
              Address &amp; Coordinates
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6B5347] dark:text-[#C4B4A5]">
              {BUSINESS.address}
            </p>
            <p className="mt-1 text-xs text-[#8E7769] dark:text-[#A39180] tabular-nums">
              Coordinates: {BUSINESS.coordinates.label}
            </p>
          </div>
          <a
            href={BUSINESS.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#D7C8B7] dark:border-[#46382E] px-4 text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6] hover:bg-[#F2EAE0] dark:hover:bg-[#2A211B] transition-colors"
          >
            <span>Get Directions</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] p-6">
          <div>
            <Phone className="h-5 w-5 text-[#B4693A] dark:text-[#D9945E]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
              Phone &amp; WhatsApp
            </h2>
            <p className="mt-2 text-sm text-[#6B5347] dark:text-[#C4B4A5]">
              <a
                href={BUSINESS.phoneHref}
                className="font-medium text-[#2B1A12] dark:text-[#F6EFE6] hover:text-[#945229] dark:hover:text-[#D9945E] underline decoration-[#D4C3B2] underline-offset-4"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </p>
            <p className="mt-1 text-xs text-[#8E7769] dark:text-[#A39180]">
              Click below to call directly or message on WhatsApp
            </p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md bg-[#2B1A12] dark:bg-[#D9945E] px-3 text-sm font-medium text-[#FAF6F1] dark:text-[#14100D] hover:bg-[#442C1E] dark:hover:bg-[#E4A573] transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={`https://wa.me/${BUSINESS.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#D7C8B7] dark:border-[#46382E] px-3 text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6] hover:bg-[#F2EAE0] dark:hover:bg-[#2A211B] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] p-6">
          <div>
            <Clock className="h-5 w-5 text-[#B4693A] dark:text-[#D9945E]" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
              Opening Hours
            </h2>
            <p className="mt-2 text-sm text-[#6B5347] dark:text-[#C4B4A5]">
              {BUSINESS.hours}
            </p>
            <p className="mt-1 text-xs text-[#8E7769] dark:text-[#A39180]">
              Advance orders accepted for early morning or late evening event deliveries.
            </p>
          </div>
          <p className="mt-5 text-xs font-medium text-[#945229] dark:text-[#D9945E]">
            Open for dine-in, takeaway &amp; event bookings
          </p>
        </div>
      </div>

      {/* Table Booking / Cake Order / Inquiry Form */}
      <section className="mb-12 rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713] p-6 sm:p-8">
        <div className="mb-6">
          <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
            Quick Message
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
            Table Booking, Cake Order &amp; Inquiry
          </h2>
        </div>

        {submitted ? (
          <div className="py-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF6EE] text-[#1E7A3D] dark:bg-[#1A3323] dark:text-[#66D18B]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-2xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
              Inquiry Prepared
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#6B5347] dark:text-[#C4B4A5]">
              Thank you, <strong className="text-[#2B1A12] dark:text-[#F6EFE6]">{submitted.name}</strong>. Your <strong className="text-[#2B1A12] dark:text-[#F6EFE6]">{submitted.inquiryType}</strong> message is ready. Send it over WhatsApp for an instant reply from our counter.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(submitted)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#2B1A12] dark:bg-[#D9945E] px-5 text-sm font-medium text-[#FAF6F1] dark:text-[#14100D] hover:bg-[#442C1E] dark:hover:bg-[#E4A573] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="inline-flex h-11 items-center rounded-md border border-[#D7C8B7] dark:border-[#46382E] px-5 text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6] hover:bg-[#F2EAE0] dark:hover:bg-[#2A211B] transition-colors cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inq-type" className="block text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6]">
                Inquiry Type
              </label>
              <select
                id="inq-type"
                value={form.inquiryType}
                onChange={(e) => setForm({...form, inquiryType: e.target.value})}
                className="mt-1.5 h-11 w-full rounded-md border border-[#D7C8B7] dark:border-[#3F332B] bg-[#FAF6F1] dark:bg-[#14100D] px-3.5 text-sm text-[#2B1A12] dark:text-[#F6EFE6] focus:border-[#B4693A] dark:focus:border-[#D9945E] focus:outline-none focus:ring-2 focus:ring-[#B4693A]/20"
              >
                <option value="Table Booking">Table Booking</option>
                <option value="Custom Cake / Food Order">Custom Cake / Food Order</option>
                <option value="Event Catering Inquiry">Event Catering Inquiry</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="inq-date" className="block text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6]">
                Preferred Date / Time
              </label>
              <input
                id="inq-date"
                type="text"
                value={form.preferredDate}
                onChange={(e) => setForm({...form, preferredDate: e.target.value})}
                placeholder="e.g. Tomorrow, 7:00 PM"
                className="mt-1.5 h-11 w-full rounded-md border border-[#D7C8B7] dark:border-[#3F332B] bg-[#FAF6F1] dark:bg-[#14100D] px-3.5 text-sm text-[#2B1A12] dark:text-[#F6EFE6] placeholder:text-[#8E7769] focus:border-[#B4693A] dark:focus:border-[#D9945E] focus:outline-none focus:ring-2 focus:ring-[#B4693A]/20"
              />
            </div>

            <div>
              <label htmlFor="inq-name" className="block text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6]">
                Your Name
              </label>
              <input
                id="inq-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
                placeholder="Full name"
                className="mt-1.5 h-11 w-full rounded-md border border-[#D7C8B7] dark:border-[#3F332B] bg-[#FAF6F1] dark:bg-[#14100D] px-3.5 text-sm text-[#2B1A12] dark:text-[#F6EFE6] placeholder:text-[#8E7769] focus:border-[#B4693A] dark:focus:border-[#D9945E] focus:outline-none focus:ring-2 focus:ring-[#B4693A]/20"
              />
            </div>

            <div>
              <label htmlFor="inq-phone" className="block text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6]">
                Phone Number
              </label>
              <input
                id="inq-phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({...form, phone: e.target.value})}
                placeholder="+91 98765 43210"
                className="mt-1.5 h-11 w-full rounded-md border border-[#D7C8B7] dark:border-[#3F332B] bg-[#FAF6F1] dark:bg-[#14100D] px-3.5 text-sm text-[#2B1A12] dark:text-[#F6EFE6] placeholder:text-[#8E7769] focus:border-[#B4693A] dark:focus:border-[#D9945E] focus:outline-none focus:ring-2 focus:ring-[#B4693A]/20"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="inq-msg" className="block text-sm font-medium text-[#2B1A12] dark:text-[#F6EFE6]">
                Details
              </label>
              <textarea
                id="inq-msg"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({...form, message: e.target.value})}
                placeholder="Share cake flavor/message, number of guests for dining, or any questions..."
                className="mt-1.5 w-full rounded-md border border-[#D7C8B7] dark:border-[#3F332B] bg-[#FAF6F1] dark:bg-[#14100D] p-3.5 text-sm text-[#2B1A12] dark:text-[#F6EFE6] placeholder:text-[#8E7769] focus:border-[#B4693A] dark:focus:border-[#D9945E] focus:outline-none focus:ring-2 focus:ring-[#B4693A]/20"
              />
            </div>

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-md bg-[#2B1A12] dark:bg-[#D9945E] px-6 text-sm font-medium text-[#FAF6F1] dark:text-[#14100D] hover:bg-[#442C1E] dark:hover:bg-[#E4A573] transition-colors cursor-pointer"
              >
                Send Inquiry
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Large Full-Width Extra Zoomed-In Satellite View Map */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
              Maximum Close Zoom (z=20) · Satellite View
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
              Exact Location Map
            </h2>
          </div>
          <a
            href={BUSINESS.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-md bg-[#2B1A12] dark:bg-[#D9945E] px-4 text-sm font-medium text-[#FAF6F1] dark:text-[#14100D] hover:bg-[#442C1E] dark:hover:bg-[#E4A573] transition-colors"
          >
            <span>Open Directions in Google Maps</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <SatelliteMap heightClass="h-[420px] sm:h-[520px]" />
      </section>
    </div>
  );
}
