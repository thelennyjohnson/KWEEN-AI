import type { ClothingItem, GalleryItem } from '../types';

interface TryOnModalProps {
  visible: boolean;
  message?: string;
  gallery: GalleryItem[];
  selectedProduct: ClothingItem | null;
}

export function TryOnModal({
  visible,
  message = 'We are creating your look.',
  gallery,
  selectedProduct,
}: TryOnModalProps) {
  const inspiration = [...gallery, ...gallery];

  return (
    <div
      className={`fixed inset-0 grid place-items-center z-50 transition-opacity duration-200 ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      style={{ background: 'rgba(12,9,22,0.34)' }}
    >
      <div
        className="w-[min(92vw,390px)] rounded-3xl overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.96)', boxShadow: '0 18px 40px rgba(75,34,184,0.1)' }}
      >
        <div className="relative h-[248px] overflow-hidden">
          <div className="carousel-track h-full px-0 gap-0">
            {inspiration.map((item, index) => (
              <div key={`${item.id}-${index}`} className="w-[340px] shrink-0 h-full relative">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, rgba(12,9,22,0.08), rgba(12,9,22,0.58))' }}
                />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 px-5 py-5 flex flex-col justify-end text-left">
            <p className="text-[#4b22b8] text-[11px] font-bold tracking-widest uppercase mb-2">
              Creating Your Look
            </p>
            <h3 className="font-serif text-white text-[26px] font-bold mb-2">
              Creating your look
            </h3>
            <p className="text-white/88 text-[13px] leading-relaxed m-0 mb-4 max-w-[240px]">
              {message}
            </p>
            <div className="loader-ring" />
          </div>
        </div>

        <div className="px-5 py-4">
          {selectedProduct ? (
            <div className="rounded-[18px] border border-[rgba(75,34,184,0.13)] bg-[#faf8ff] p-3">
              <p className="text-[#7f768f] text-[10px] font-bold tracking-widest uppercase mb-2">
                Selected Piece
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="w-[68px] h-[84px] rounded-[14px] object-cover"
                />
                <div>
                  <strong className="block text-[#2d2d2d] text-[13px] mb-1">{selectedProduct.title}</strong>
                  <span className="block text-[#4b22b8] text-[12px] font-bold mb-1">
                    ${selectedProduct.price.toFixed(2)}
                  </span>
                  <span className="text-[#7f768f] text-[11px]">{selectedProduct.source}</span>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
