import { Heart, Eye, Share2, Download, Star } from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { GalleryCard } from '../components/GalleryCard';
import { ProductLinkCard } from '../components/ProductLinkCard';
import type { ClothingItem, GalleryItem } from '../types';

interface ResultPageProps {
  look: GalleryItem | null;
  gallery: GalleryItem[];
  featuredProducts: ClothingItem[];
  rating: number;
  onBack: () => void;
  onGalleryNav: () => void;
  onLike: () => void;
  onView: () => void;
  onShare: () => void;
  onDownload: () => void;
  onRate: (stars: number) => void;
  onShareCard: (item: GalleryItem) => void;
  onDownloadCard: (item: GalleryItem) => void;
  onOpenGalleryItem: (item: GalleryItem) => void;
}

function formatViews(views: number): string {
  if (views >= 1000) {
    const compact = (views / 1000).toFixed(views % 1000 === 0 ? 0 : 1);
    return `${compact}k`;
  }
  return String(views);
}

export function ResultPage({
  look,
  gallery,
  featuredProducts,
  rating,
  onBack,
  onGalleryNav,
  onLike,
  onView,
  onShare,
  onDownload,
  onRate,
  onShareCard,
  onDownloadCard,
  onOpenGalleryItem,
}: ResultPageProps) {
  if (!look) return null;

  return (
    <div className="page-enter flex flex-col min-h-screen">
      <AppHeader onBack={onBack} rightLabel="Top Ranked" onRight={onGalleryNav} />

      {/* Result hero */}
      <section className="bg-white px-5 pt-4 pb-5 mt-2">
        <div
          className="relative overflow-hidden rounded-[22px] shadow-kween"
          style={{ aspectRatio: '3/4', background: 'linear-gradient(160deg, #e4dbff, #f8f1ff)' }}
        >
          <img
            src={look.image}
            alt={look.title}
            className="w-full h-full object-cover object-top block"
          />
          <div className="absolute left-3 bottom-3 px-3 py-2 rounded-full text-[#4b22b8] text-[11px] font-bold bg-white/92">
            Published to gallery
          </div>
        </div>
        <div className="pt-4">
          <p className="text-[#4b22b8] text-[11px] font-bold tracking-widest uppercase mb-1">
            AI Styled Preview
          </p>
          <h2 className="font-serif text-[20px] font-bold mb-2 text-[#2d2d2d]">{look.title}</h2>
          <p className="text-[#7f768f] text-[13px] leading-relaxed m-0 mb-4">{look.description}</p>
          <div className="flex gap-2.5 flex-wrap">
            <div className="min-w-[88px] px-3.5 py-3 rounded-[14px] bg-[#f8f5ff]">
              <strong className="block text-[#4b22b8] text-[18px]">{look.likes}</strong>
              <span className="text-[#7f768f] text-[11px]">Likes</span>
            </div>
            <div className="min-w-[88px] px-3.5 py-3 rounded-[14px] bg-[#f8f5ff]">
              <strong className="block text-[#4b22b8] text-[18px]">{formatViews(look.views)}</strong>
              <span className="text-[#7f768f] text-[11px]">Views</span>
            </div>
          </div>
        </div>
      </section>

      {/* Actions */}
      <section className="bg-white px-5 pb-4">
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { label: 'Like', icon: <Heart size={14} />, action: onLike },
            { label: 'View', icon: <Eye size={14} />, action: onView },
            { label: 'Share', icon: <Share2 size={14} />, action: onShare },
            { label: 'Download', icon: <Download size={14} />, action: onDownload },
          ].map(({ label, icon, action }) => (
            <button
              key={label}
              onClick={action}
              className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-full border-[1.5px] border-[rgba(75,34,184,0.13)] bg-white text-[#2d2d2d] font-bold text-sm transition-all hover:-translate-y-px hover:text-[#4b22b8] hover:border-[#4b22b8]"
            >
              {icon}
              {label}
            </button>
          ))}
        </div>
      </section>

      {featuredProducts[0] ? (
        <section className="bg-white px-5 pt-5 pb-5 mt-2">
          <p className="text-[#4b22b8] text-[11px] font-bold tracking-widest uppercase mb-1">
            Styled Product
          </p>
          <h2 className="font-serif text-[22px] font-bold mb-3.5 text-[#2d2d2d]">Shop the piece you just tried on</h2>
          <ProductLinkCard item={featuredProducts[0]} />
        </section>
      ) : null}

      {/* Gallery */}
      <section className="bg-white px-5 pt-5 pb-5 mt-2">
        <h2 className="font-serif text-[22px] font-bold mb-3.5 text-[#2d2d2d]">Gallery</h2>
        <div className="grid grid-cols-2 gap-3">
          {gallery.slice(0, 2).map((item) => (
            <GalleryCard
              key={item.id}
              item={item}
              onShare={onShareCard}
              onDownload={onDownloadCard}
              onOpen={onOpenGalleryItem}
            />
          ))}
        </div>
      </section>

      {/* Rating */}
      <section className="bg-white px-5 py-5 mt-2 text-center">
        <p className="text-[#7f768f] text-[14px] leading-relaxed mb-3.5">
          On a scale of 1 to 5, how satisfied are you with this result?
        </p>
        <div className="flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              key={i}
              onClick={() => onRate(i)}
              className="w-[34px] h-[34px] border-0 bg-none cursor-pointer transition-all hover:scale-110 p-0"
              aria-label={`Rate ${i} stars`}
            >
              <Star
                size={34}
                fill={i <= rating ? '#f5a623' : 'transparent'}
                stroke="#f5a623"
                strokeWidth={1}
                style={{ opacity: i <= rating ? 1 : 0.25 }}
              />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
