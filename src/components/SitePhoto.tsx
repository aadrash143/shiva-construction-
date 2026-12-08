import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SitePhotoProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

export function SitePhoto({ src, alt, caption, className = '' }: SitePhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 border border-slate-200 text-slate-500 p-6 text-center ${className}`}
      >
        <Building2 className="h-8 w-8 text-slate-400 mb-2" />
        <p className="text-sm font-medium text-slate-700">{alt}</p>
        {caption && <p className="mt-1 text-xs text-slate-500">{caption}</p>}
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
