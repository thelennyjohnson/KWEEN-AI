import { Share2, Download, Heart, Eye } from 'lucide-react';
import type { GalleryItem } from '../types';

interface GalleryCardProps {
  item: GalleryItem;
  onShare: (item: GalleryItem) => void;
  onDownload: (item: GalleryItem) => void;
  onOpen: (item: GalleryItem) => void;
}

function formatViews(views: number): string {
  if (views >= 1000) {
    const compact = (views / 1000).toFixed(views % 1000 === 0 ? 0 : 1);
    return `${compact}k`;
  }
  return String(views);
}

export function GalleryCard({ item, onShare, onDownload, onOpen }: GalleryCardProps) {
  return (
    <article
      className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-gray-200 shadow-kween cursor-pointer transition-all hover:-translate-y-px"
      onClick={() => onOpen(item)}
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover block"
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(8,7,15,0.02), rgba(8,7,15,0.5))' }}
      />

      {/* Action buttons */}
      <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
        <button
          onClick={(event) => {
            event.stopPropagation();
            onShare(item);
          }}
          className="w-8 h-8 rounded-full bg-[#4b22b8] text-white flex items-center justify-center transition-all hover:bg-[#6b3fd4]"
          aria-label="Share"
        >
          <Share2 size={14} strokeWidth={2} />
        </button>
        <button
          onClick={(event) => {
            event.stopPropagation();
            onDownload(item);
          }}
          className="w-8 h-8 rounded-full bg-[#4b22b8] text-white flex items-center justify-center transition-all hover:bg-[#6b3fd4]"
          aria-label="Download"
        >
          <Download size={14} strokeWidth={2} />
        </button>
      </div>

      {/* Stats */}
      <div className="absolute bottom-2.5 right-2.5 flex flex-col items-center gap-1.5">
        <div className="flex flex-col items-center gap-0.5 text-white" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
          <Heart size={15} fill="#ff6b8a" stroke="#ff6b8a" strokeWidth={2} />
          <span className="text-[10px] font-semibold">{item.likes}</span>
        </div>
        <div className="flex flex-col items-center gap-0.5 text-white" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
          <Eye size={15} strokeWidth={2} />
          <span className="text-[10px] font-semibold">{formatViews(item.views)}</span>
        </div>
      </div>

      {/* Caption */}
      <div className="absolute left-3 bottom-3 max-w-[calc(100%-74px)]">
        {item.featuredProductIds?.length ? (
          <span className="inline-flex items-center rounded-full px-2.5 py-1 mb-2 bg-white/92 text-[#4b22b8] text-[10px] font-bold uppercase tracking-wide">
            View outfit details
          </span>
        ) : null}
        <strong className="block mb-1 text-[12px] text-white">{item.title}</strong>
        <p className="m-0 text-[10px] leading-[1.35] text-white/80">{item.description}</p>
      </div>
    </article>
  );
}
