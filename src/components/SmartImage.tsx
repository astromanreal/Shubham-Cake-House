import {useState} from 'react';
import {CakeSlice} from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SmartImage({src, alt, className = ''}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFE5D8] dark:bg-[#271E19] text-[#6B5347] dark:text-[#C4B4A5] p-6 text-center ${className}`}
      >
        <CakeSlice className="h-8 w-8 text-[#B4693A] dark:text-[#D9945E] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
