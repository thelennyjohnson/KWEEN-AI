import { useEffect, useRef, useState, useCallback } from 'react';
import { HomePage } from './pages/HomePage';
import { StylistPage } from './pages/StylistPage';
import { ResultPage } from './pages/ResultPage';
import { GalleryPage } from './pages/GalleryPage';
import { Toast } from './components/Toast';
import { TryOnModal } from './components/TryOnModal';
import { GalleryDetailModal } from './components/GalleryDetailModal';
import type { ClothingItem, GalleryItem, MockDatabase, VertexStatus } from './types';
import { CrownLogo } from './components/CrownLogo';
import { apiUrl } from './api';

type Page = 'home' | 'stylist' | 'result' | 'gallery';

function useToast() {
  const [message, setMessage] = useState('');
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback((msg: string) => {
    setMessage(msg);
    setVisible(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setVisible(false), 2200);
  }, []);

  return { message, visible, show };
}

async function fileToOptimizedDataUrl(file: File): Promise<string> {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
    throw new Error('Use a PNG, JPG, or WEBP photo for Nano Banana testing.');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('The photo could not be opened in the browser.'));
      img.src = objectUrl;
    });

    const maxDimension = 1536;
    const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
    const width = Math.max(1, Math.round(image.width * scale));
    const height = Math.max(1, Math.round(image.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Image conversion failed because the canvas context was unavailable.');
    }

    context.drawImage(image, 0, 0, width, height);
    return canvas.toDataURL('image/jpeg', 0.9);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [db, setDb] = useState<MockDatabase | null>(null);
  const [selectedModelId, setSelectedModelId] = useState('');
  const [selectedProductId, setSelectedProductId] = useState('');
  const [uploadedPhoto, setUploadedPhoto] = useState('');
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [createdLookId, setCreatedLookId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'likes' | 'recent'>('likes');
  const [rating, setRating] = useState(1);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('We are creating your look.');
  const [, setVertexStatus] = useState<VertexStatus | null>(null);
  const [activeGalleryItemId, setActiveGalleryItemId] = useState<string | null>(null);
  const toast = useToast();

  useEffect(() => {
    async function loadDb() {
      try {
        const response = await fetch(apiUrl('/api/mock-db'));
        if (!response.ok) {
          throw new Error(`Failed to load gallery data: ${response.status}`);
        }
        const payload = await response.json();
        const nextDb = payload.data as MockDatabase;
        setDb(nextDb);
        setGallery(nextDb.gallery);
        setSelectedModelId(nextDb.models[0]?.id || '');
        setSelectedProductId(nextDb.clothes[0]?.id || '');
        setVertexStatus(payload.vertex as VertexStatus);
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unable to load the gallery data.';
        toast.show(message);
      }
    }

    loadDb();
  }, [toast.show]);

  const models = db?.models ?? [];
  const clothes = db?.clothes ?? [];
  const selectedModel = models.find((model) => model.id === selectedModelId) ?? null;
  const selectedProduct = clothes.find((product) => product.id === selectedProductId) ?? null;
  const currentLook = gallery.find((item) => item.id === createdLookId) ?? null;
  const activeGalleryItem = gallery.find((item) => item.id === activeGalleryItemId) ?? null;

  function getFeaturedProducts(item: GalleryItem | null): ClothingItem[] {
    if (!item?.featuredProductIds?.length) return [];
    return item.featuredProductIds
      .map((productId) => clothes.find((product) => product.id === productId))
      .filter((product): product is ClothingItem => Boolean(product));
  }

  function goTo(nextPage: Page) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handlePhotoSelect(file: File) {
    fileToOptimizedDataUrl(file)
      .then((dataUrl) => {
        setUploadedPhoto(dataUrl);
        goTo('stylist');
        toast.show('Custom model photo loaded');
      })
      .catch((error) => {
        const message = error instanceof Error ? error.message : 'The uploaded photo could not be prepared.';
        toast.show(message);
      });
  }

  async function handleTryOn() {
    if (!selectedProduct) {
      toast.show('Pick a clothing image first');
      return;
    }

    const personImageUrl = uploadedPhoto || selectedModel?.image;
    if (!personImageUrl) {
      goTo('home');
      toast.show('Pick a model or upload a photo first');
      return;
    }

    try {
      setModalMessage('Hold on while we create your look.');
      setModalVisible(true);

      const response = await fetch(apiUrl('/api/try-on'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          modelId: selectedModel?.id,
          clothingId: selectedProduct.id,
          personImageUrl,
          productImageUrl: selectedProduct.image,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || 'Could not create your look.');
      }

      const look: GalleryItem = {
        id: `vertex-look-${Date.now()}`,
        title: `${payload.modelName} x ${payload.clothingTitle}`,
        description: `Generated with ${payload.provider} using model ${payload.modelVersion}.`,
        image: payload.resultImage,
        likes: 1,
        views: 48,
        createdAt: Date.now(),
        featuredProductIds: [selectedProduct.id],
      };

      setCreatedLookId(look.id);
      setGallery((prev) => [look, ...prev]);
      setRating(1);
      goTo('result');
      toast.show('Your look is ready');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not create your look.';
      toast.show(message);
    } finally {
      setModalVisible(false);
    }
  }

  function handleLike() {
    if (!createdLookId) return;
    setGallery((prev) => prev.map((item) => (item.id === createdLookId ? { ...item, likes: item.likes + 1 } : item)));
    toast.show('Look liked');
  }

  function handleView() {
    if (!createdLookId) return;
    setGallery((prev) => prev.map((item) => (item.id === createdLookId ? { ...item, views: item.views + 24 } : item)));
    toast.show('Views updated');
  }

  async function handleShare(item: GalleryItem) {
    const text = `Check out this KWEEN look: ${item.title}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'KWEEN', text });
        toast.show('Shared successfully');
      } catch {
        toast.show('Share cancelled');
      }
      return;
    }
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    }
    toast.show('Share text copied');
  }

  function handleDownload(item: GalleryItem) {
    const link = document.createElement('a');
    link.href = item.image;
    link.download = `${item.title.toLowerCase().replace(/\s+/g, '-')}.png`;
    link.click();
    toast.show('Look downloaded');
  }

  function handleBuy() {
    if (!selectedProduct) return;
    window.open(selectedProduct.ctaUrl, '_blank', 'noopener,noreferrer');
  }

  function handleResetUpload() {
    setUploadedPhoto('');
    setCreatedLookId(null);
    toast.show('Switched back to database models');
  }

  return (
    <div className="flex justify-center min-h-screen py-[18px] px-[18px]">
      <div
        className="w-full max-w-[430px] min-h-[calc(100vh-36px)] rounded-[28px] overflow-hidden relative"
        style={{
          background: '#f7f4f0',
          border: '1px solid rgba(255,255,255,0.8)',
          boxShadow: '0 28px 70px rgba(25,18,53,0.14)',
        }}
      >
        {page === 'home' && (
          <HomePage
            models={models}
            selectedModelId={selectedModelId}
            gallery={gallery}
            onModelSelect={(id) => {
              setSelectedModelId(id);
              setUploadedPhoto('');
              goTo('stylist');
              toast.show('Style muse selected');
            }}
            onPhotoSelect={handlePhotoSelect}
            onGalleryNav={() => goTo('gallery')}
            onShare={handleShare}
            onDownload={handleDownload}
            onOpenGalleryItem={(item) => setActiveGalleryItemId(item.id)}
          />
        )}
        {page === 'stylist' && (
          <StylistPage
            model={selectedModel}
            uploadedPhoto={uploadedPhoto}
            clothes={clothes}
            selectedProductId={selectedProductId}
            gallery={gallery}
            onBack={() => goTo('home')}
            onNewPhoto={handleResetUpload}
            onSelectProduct={setSelectedProductId}
            onBuy={handleBuy}
            onTryOn={handleTryOn}
            onShare={handleShare}
            onDownload={handleDownload}
            onOpenGalleryItem={(item) => setActiveGalleryItemId(item.id)}
          />
        )}
        {page === 'result' && (
          <ResultPage
            look={currentLook}
            gallery={gallery}
            featuredProducts={getFeaturedProducts(currentLook)}
            rating={rating}
            onBack={() => goTo('stylist')}
            onGalleryNav={() => goTo('gallery')}
            onLike={handleLike}
            onView={handleView}
            onShare={() => currentLook && handleShare(currentLook)}
            onDownload={() => currentLook && handleDownload(currentLook)}
            onRate={(nextRating) => {
              setRating(nextRating);
              toast.show(`Rated ${nextRating} out of 5`);
            }}
            onShareCard={handleShare}
            onDownloadCard={handleDownload}
            onOpenGalleryItem={(item) => setActiveGalleryItemId(item.id)}
          />
        )}
        {page === 'gallery' && (
          <GalleryPage
            gallery={gallery}
            sortBy={sortBy}
            onBack={() => goTo('home')}
            onHomeNav={() => goTo('home')}
            onSort={setSortBy}
            onShare={handleShare}
            onDownload={handleDownload}
            onOpenGalleryItem={(item) => setActiveGalleryItemId(item.id)}
          />
        )}

        <footer className="bg-[#1a1a2e] text-white px-5 pt-6 pb-4">
          <div className="flex items-center gap-2 mb-3.5">
            <CrownLogo size={22} />
            <span className="font-serif text-[20px] tracking-[0.12em]">KWEEN</span>
          </div>
          <div className="flex gap-4 flex-wrap">
            {['Studio', 'Try-On', 'Wardrobe', 'Gallery'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-[12px] text-white/48 no-underline hover:text-white transition-colors"
                style={{ color: 'rgba(255,255,255,0.48)' }}
              >
                {link}
              </a>
            ))}
          </div>
        </footer>
      </div>

      <Toast message={toast.message} visible={toast.visible} />
      <TryOnModal
        visible={modalVisible}
        message={modalMessage}
        gallery={gallery}
        selectedProduct={selectedProduct}
      />
      <GalleryDetailModal
        visible={Boolean(activeGalleryItem)}
        item={activeGalleryItem}
        products={getFeaturedProducts(activeGalleryItem)}
        onClose={() => setActiveGalleryItemId(null)}
      />
    </div>
  );
}
