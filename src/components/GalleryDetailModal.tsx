import { X } from 'lucide-react';
import type { ClothingItem, GalleryItem } from '../types';
import { ProductLinkCard } from './ProductLinkCard';

interface GalleryDetailModalProps {
  visible: boolean;
  item: GalleryItem | null;
  products: ClothingItem[];
  onClose: () => void;
}

export function GalleryDetailModal({ visible, item, products, onClose }: GalleryDetailModalProps) {
  if (!visible || !item) return null;

  return (
    <div
      className="fixed inset-0 z-50 px-4 py-6 overflow-y-auto"
      style={{ background: 'rgba(12,9,22,0.52)' }}
    >
      <div className="max-w-[430px] mx-auto rounded-[28px] bg-[#fcfbff] shadow-[0_30px_80px_rgba(25,18,53,0.2)] overflow-hidden">
        <div className="relative">
          <img src={item.image} alt={item.title} className="w-full h-[360px] object-cover" />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(12,9,22,0.04), rgba(12,9,22,0.65))' }}
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/92 text-[#4b22b8] flex items-center justify-center border border-white/70"
            aria-label="Close gallery look"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
          <div className="absolute left-4 right-4 bottom-4">
            <p className="text-white/80 text-[11px] font-bold tracking-widest uppercase mb-2">
              Styled Look
            </p>
            <h2 className="font-serif text-[26px] font-bold text-white mb-2">
              {item.title}
            </h2>
            <p className="text-white/85 text-[13px] leading-relaxed m-0">
              {item.description}
            </p>
          </div>
        </div>

        <section className="px-4 pt-4 pb-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[#4b22b8] text-[11px] font-bold tracking-widest uppercase mb-1">
                Shop The Look
              </p>
              <h3 className="font-serif text-[20px] font-bold text-[#2d2d2d]">
                Pieces in this gallery outfit
              </h3>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {products.map((product) => (
              <ProductLinkCard key={product.id} item={product} compact />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
