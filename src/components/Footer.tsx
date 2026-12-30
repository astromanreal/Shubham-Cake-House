import {Phone, MapPin, Clock} from 'lucide-react';
import {BUSINESS, NAV_LINKS, RoutePath} from '../data/businessData';
import {SatelliteMap} from './SatelliteMap';

interface FooterProps {
  activeRoute: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

export function Footer({activeRoute, onNavigate}: FooterProps) {
  const showFooterMap = activeRoute !== '/contact';

  return (
    <footer className="mt-16 border-t border-[#E7DDD1] dark:border-[#2E241E] bg-[#F4ECE2] dark:bg-[#1A1410] transition-colors duration-200">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
        {showFooterMap && (
          <div className="mb-12">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-[#945229] dark:text-[#D9945E]">
                  Find Us in Chirki
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
                  Exact Satellite Location
                </h2>
              </div>
              <p className="text-sm text-[#6B5347] dark:text-[#C4B4A5]">
                Zoomed directly onto Shubham Cake House
              </p>
            </div>
            <SatelliteMap heightClass="h-[280px] sm:h-[320px]" compact />
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-display text-2xl font-semibold text-[#2B1A12] dark:text-[#F6EFE6]"
            >
              {BUSINESS.name}
            </a>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6B5347] dark:text-[#C4B4A5]">
              {BUSINESS.tagline}. Serving Chirki and Giridih with fresh custom cakes, full dine-in Indian and Indo-Chinese meals, and dependable event catering.
            </p>
            <p className="mt-4 text-xs text-[#6B5347] dark:text-[#B5A291]">
              Event Booking Note: Please place custom multi-tier cake and bulk catering orders 2–7 days in advance for seamless preparation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="text-[#6B5347] hover:text-[#2B1A12] dark:text-[#C4B4A5] dark:hover:text-[#F6EFE6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Contact Details */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">Visit &amp; Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#6B5347] dark:text-[#C4B4A5]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B4693A] dark:text-[#D9945E]" aria-hidden="true" />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B4693A] dark:text-[#D9945E]" aria-hidden="true" />
                <a
                  href={BUSINESS.phoneHref}
                  className="hover:text-[#2B1A12] dark:hover:text-[#F6EFE6] underline decoration-[#D4C3B2] dark:decoration-[#4A3B31] underline-offset-4 transition-colors"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B4693A] dark:text-[#D9945E]" aria-hidden="true" />
                <span>{BUSINESS.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7DDD1] dark:border-[#2E241E] pt-6 text-xs text-[#6B5347] dark:text-[#B5A291]">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p className="tabular-nums">
            {BUSINESS.shortAddress} · {BUSINESS.coordinates.label}
          </p>
        </div>
      </div>
    </footer>
  );
}
