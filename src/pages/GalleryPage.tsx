import { AppHeader } from '../components/AppHeader';
import { GalleryCard } from '../components/GalleryCard';
import type { GalleryItem } from '../types';

interface GalleryPageProps {
  gallery: GalleryItem[];
  sortBy: 'likes' | 'recent';
  onBack: () => void;
  onHomeNav: () => void;
  onSort: (sort: 'likes' | 'recent') => void;
  onShare: (item: GalleryItem) => void;
  onDownload: (item: GalleryItem) => void;
  onOpenGalleryItem: (item: GalleryItem) => void;
}

export function GalleryPage({
  gallery,
  sortBy,
  onBack,
  onHomeNav,
  onSort,
  onShare,
  onDownload,
  onOpenGalleryItem,
}: GalleryPageProps) {
  const sorted = [...gallery].sort((a, b) => {
    if (sortBy === 'recent') return b.createdAt - a.createdAt;
    return b.likes - a.likes;
  });

  return (
    <div className="page-enter flex flex-col min-h-screen">
      <AppHeader onBack={onBack} rightLabel="Home" onRight={onHomeNav} />

      <section className="bg-white px-5 pt-3.5 pb-5 text-left">
        <p className="text-[#4b22b8] text-[11px] font-bold tracking-widest uppercase mb-1">
          Community Looks
        </p>
        <h2 className="font-serif text-[22px] font-bold mb-2 text-[#2d2d2d]">Tap a look to shop the outfit</h2>
        <p className="text-[#7f768f] text-[13px] leading-relaxed mb-4">
          Every gallery card opens a closer look at the outfit pieces and the buy links behind them.
        </p>
        <div className="flex gap-2.5 flex-wrap">
          {(['likes', 'recent'] as const).map((sort) => (
            <button
              key={sort}
              onClick={() => onSort(sort)}
              className={`px-4 py-3 rounded-full border-[1.5px] font-bold text-sm transition-all hover:-translate-y-px ${
                sortBy === sort
                  ? 'bg-[#4b22b8] text-white border-[#4b22b8]'
                  : 'bg-white text-[#2d2d2d] border-[rgba(75,34,184,0.13)] hover:text-[#4b22b8]'
              }`}
            >
              {sort === 'likes' ? 'Most Liked' : 'Newest'}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 pb-5">
        <div className="grid grid-cols-1 gap-3">
          {sorted.map((item) => (
            <GalleryCard
              key={item.id}
              item={item}
              onShare={onShare}
              onDownload={onDownload}
              onOpen={onOpenGalleryItem}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
