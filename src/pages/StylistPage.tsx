import { ShoppingBag, ScanSearch } from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { GalleryCard } from '../components/GalleryCard';
import type { ClothingItem, GalleryItem, ModelProfile } from '../types';

interface StylistPageProps {
  model: ModelProfile | null;
  uploadedPhoto: string;
  clothes: ClothingItem[];
  selectedProductId: string;
  gallery: GalleryItem[];
  onBack: () => void;
  onNewPhoto: () => void;
  onSelectProduct: (id: string) => void;
  onBuy: () => void;
  onTryOn: () => void;
  onShare: (item: GalleryItem) => void;
  onDownload: (item: GalleryItem) => void;
  onOpenGalleryItem: (item: GalleryItem) => void;
}

export function StylistPage({
  model,
  uploadedPhoto,
  clothes,
  selectedProductId,
  gallery,
  onBack,
  onNewPhoto,
  onSelectProduct,
  onBuy,
  onTryOn,
  onShare,
  onDownload,
  onOpenGalleryItem,
}: StylistPageProps) {
  const selected = clothes.find((product) => product.id === selectedProductId) ?? clothes[0] ?? null;
  const previewImage = uploadedPhoto || model?.image || '';

  return (
    <div className="page-enter flex flex-col min-h-screen">
      <AppHeader onBack={onBack} rightLabel="New Photo" onRight={onNewPhoto} />

      <section className="bg-white px-5 pt-3.5 pb-5 text-center">
        <div
          className="relative max-w-[320px] mx-auto overflow-hidden rounded-[22px] shadow-kween"
          style={{ aspectRatio: '3/4', background: 'linear-gradient(160deg, #e4dbff, #f8f1ff)' }}
        >
          {previewImage ? (
            <img
              src={previewImage}
              alt={model?.name || 'Selected model'}
              className="w-full h-full object-cover object-top block"
            />
          ) : (
            <div className="w-full h-full grid place-items-center text-[#7f768f] text-sm">
              Pick a model or upload a photo
            </div>
          )}
          <div className="absolute left-3 bottom-3 px-3 py-2 rounded-full text-[#4b22b8] text-[11px] font-bold bg-white/92">
            {uploadedPhoto ? 'Uploaded photo' : model ? `${model.name} • ${model.city}` : 'No model selected'}
          </div>
        </div>
        <p className="mt-2.5 text-[13px] text-[#7f768f]">
          Choose a clothing image and see how it works with your selected photo.
        </p>
      </section>

      <section className="bg-white px-5 pt-4 pb-5 mt-2">
        <div className="mb-4">
          <p className="text-[#4b22b8] text-[11px] font-bold tracking-widest uppercase mb-1">
            Wardrobe Picks
          </p>
          <h2 className="font-serif text-[20px] font-bold m-0 text-[#2d2d2d]">Choose your outfit piece</h2>
        </div>

        <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-1 mb-4">
          {clothes.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product.id)}
              className={`min-w-[132px] w-[132px] rounded-[14px] p-1.5 bg-[#f8f7fb] cursor-pointer transition-all hover:-translate-y-px border-[2.5px] ${
                product.id === selectedProductId
                  ? 'border-[#4b22b8] shadow-[0_0_0_2px_rgba(75,34,184,0.16)]'
                  : 'border-transparent'
              }`}
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-[150px] object-cover rounded-[10px] block"
              />
              <div className="mt-2.5 text-[11px] font-semibold text-[#2d2d2d] text-left">
                {product.title}
              </div>
            </button>
          ))}
        </div>

        {selected && (
          <>
            <div className="font-serif text-[22px] font-bold mb-1 text-[#2d2d2d]">
              {selected.title.toUpperCase()}
            </div>
            <div className="text-[#4b22b8] text-[26px] font-bold mb-1">
              ${selected.price.toFixed(2)}
            </div>
            <div className="text-[#7f768f] text-[12px] mb-3.5">from {selected.source}</div>
            <p className="text-[#7f768f] text-[13px] leading-relaxed m-0 mb-2">{selected.description}</p>
            <p className="text-[#7f768f] text-[12px] leading-relaxed m-0 mb-4">
              Style tag: {selected.style}
            </p>
          </>
        )}

        <button
          onClick={onBuy}
          className="w-full flex items-center justify-center gap-2.5 rounded-full py-4 px-7 text-[13px] font-bold tracking-[0.07em] uppercase text-white border-0 cursor-pointer transition-all hover:-translate-y-px mt-4"
          style={{ background: 'linear-gradient(135deg, #4b22b8, #6b3fd4)' }}
        >
          <ShoppingBag size={16} strokeWidth={2} />
          View Product
        </button>
        <button
          onClick={onTryOn}
          className="w-full flex items-center justify-center gap-2.5 rounded-full py-4 px-7 text-[13px] font-bold tracking-[0.07em] uppercase text-[#4b22b8] border-2 border-[#4b22b8] bg-transparent cursor-pointer transition-all hover:bg-[#ede8ff] mt-3"
        >
          <ScanSearch size={16} strokeWidth={2} />
          See How You Look
        </button>
      </section>

      <section className="bg-white px-5 pt-5 pb-5 mt-2">
        <h2 className="font-serif text-[22px] font-bold mb-3.5 text-[#2d2d2d]">Public Gallery</h2>
        <div className="grid grid-cols-2 gap-3">
          {gallery.slice(0, 2).map((item) => (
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
