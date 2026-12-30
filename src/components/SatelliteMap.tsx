import {ExternalLink, MapPin} from 'lucide-react';
import {BUSINESS} from '../data/businessData';

interface SatelliteMapProps {
  heightClass?: string;
  compact?: boolean;
}

export function SatelliteMap({heightClass = 'h-[320px] sm:h-[360px]', compact = false}: SatelliteMapProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-[#E7DDD1] dark:border-[#352A23] bg-[#FFFDFB] dark:bg-[#1E1713]">
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b border-[#E7DDD1] dark:border-[#2E241E] ${
          compact ? 'px-4 py-3' : 'px-5 py-4'
        }`}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#2B1A12] dark:text-[#F6EFE6]">
            <MapPin className="h-4 w-4 shrink-0 text-[#B4693A] dark:text-[#D9945E]" aria-hidden="true" />
            <span>{BUSINESS.name} — Satellite View</span>
          </div>
          <p className="mt-0.5 text-xs text-[#6B5347] dark:text-[#C4B4A5] tabular-nums">
            {BUSINESS.address} · {BUSINESS.coordinates.label}
          </p>
        </div>

        <a
          href={BUSINESS.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#2B1A12] dark:bg-[#D9945E] px-3.5 text-xs font-medium text-[#FAF6F1] dark:text-[#14100D] hover:bg-[#442C1E] dark:hover:bg-[#E4A573] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4693A]"
        >
          <span>Get Directions</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className={`relative w-full ${heightClass} bg-[#231B16]`}>
        <iframe
          title="Shubham Cake House Chirki Giridih Satellite Map"
          src={BUSINESS.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
    </div>
  );
}
