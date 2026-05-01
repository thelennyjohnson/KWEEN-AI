import { useRef, useState } from 'react';
import { Camera, Sparkles } from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { CrownLogo } from '../components/CrownLogo';
import { GalleryCard } from '../components/GalleryCard';
import { StyleCarousel } from '../components/StyleCarousel';
import type { GalleryItem, ModelProfile } from '../types';

interface HomePageProps {
  models: ModelProfile[];
  selectedModelId: string;
  gallery: GalleryItem[];
  onModelSelect: (id: string) => void;
  onPhotoSelect: (file: File) => void;
  onGalleryNav: () => void;
  onShare: (item: GalleryItem) => void;
  onDownload: (item: GalleryItem) => void;
  onOpenGalleryItem: (item: GalleryItem) => void;
}

export function HomePage({
  models,
  selectedModelId,
  gallery,
  onModelSelect,
  onPhotoSelect,
  onGalleryNav,
  onShare,
  onDownload,
  onOpenGalleryItem,
}: HomePageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedStyle, setSelectedStyle] = useState('Corporate');
  const selectedModel = models.find((model) => model.id === selectedModelId) ?? models[0];

  return (
    <div className="page-enter flex flex-col min-h-screen">
      <AppHeader rightLabel="Gallery" onRight={onGalleryNav} />

      <section className="bg-white px-5 pt-3.5 pb-5 text-center">
        <div className="flex justify-center mb-3.5">
          <CrownLogo size={118} />
        </div>
        <h1 className="font-serif text-[28px] font-bold mb-2 text-[#2d2d2d]">Your Personal AI Stylist</h1>
        <p className="text-[#7f768f] text-[13px] leading-relaxed mb-4">
          Upload a photo from your gallery to get suggestions.
        </p>
        {selectedModel && (
          <div
            className="relative max-w-[320px] mx-auto overflow-hidden rounded-[22px] shadow-kween"
            style={{ aspectRatio: '3/4', background: 'linear-gradient(160deg, #e4dbff, #f8f1ff)' }}
          >
            <img
              src={selectedModel.image}
              alt={selectedModel.name}
              className="w-full h-full object-cover object-top block"
            />
            <div className="absolute left-3 bottom-3 px-3 py-2 rounded-full text-[#4b22b8] text-[11px] font-bold bg-white/92">
              {selectedModel.name} • {selectedModel.vibe}
            </div>
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onPhotoSelect(file);
          }}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="mt-4 w-full flex items-center justify-center gap-2.5 rounded-full py-4 px-7 text-[13px] font-bold tracking-[0.07em] uppercase text-white border-0 cursor-pointer transition-all hover:-translate-y-px"
          style={{ background: 'linear-gradient(135deg, #4b22b8, #6b3fd4)' }}
        >
          <Camera size={16} strokeWidth={2} />
          Upload Your Photo
        </button>
      </section>

      <section className="bg-white px-5 pt-4 pb-5 mt-2">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={16} className="text-[#4b22b8]" />
          <h2 className="font-serif text-[20px] font-bold m-0 text-[#2d2d2d]">Choose a Style</h2>
        </div>
        <p className="text-[#7f768f] text-[13px] leading-relaxed mb-4">
          Pick a mood, then choose a featured portrait below or upload your own photo.
        </p>
        <StyleCarousel selectedStyle={selectedStyle} onSelect={setSelectedStyle} />
        <div className="grid grid-cols-3 gap-3 mt-5">
          {models.map((model) => (
            <button
              key={model.id}
              type="button"
              onClick={() => onModelSelect(model.id)}
              className={`overflow-hidden rounded-[18px] text-left bg-[#f8f7fb] border-[2px] transition-all hover:-translate-y-px ${
                model.id === selectedModelId ? 'border-[#4b22b8]' : 'border-transparent'
              }`}
            >
              <img src={model.image} alt={model.name} className="w-full aspect-[3/4] object-cover block" />
              <div className="p-2">
                <strong className="block text-[12px] text-[#2d2d2d]">{model.name}</strong>
                <span className="text-[10px] text-[#7f768f]">{model.size}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 pt-5 pb-5 mt-2 flex-1">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="font-serif text-[22px] font-bold m-0 text-[#2d2d2d]">Gallery</h2>
          <button
            onClick={onGalleryNav}
            className="text-[#4b22b8] text-[13px] font-bold bg-none border-0 cursor-pointer transition-all hover:-translate-y-px"
          >
            See all
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {gallery.slice(0, 4).map((item) => (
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
