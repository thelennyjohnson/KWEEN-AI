export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  likes: number;
  views: number;
  createdAt: number;
  featuredProductIds?: string[];
}

export interface ModelProfile {
  id: string;
  name: string;
  city: string;
  height: string;
  size: string;
  vibe: string;
  image: string;
}

export interface ClothingItem {
  id: string;
  title: string;
  price: number;
  source: string;
  description: string;
  style: string;
  image: string;
  ctaUrl: string;
}

export interface MockDatabase {
  styleTags: string[];
  models: ModelProfile[];
  clothes: ClothingItem[];
  gallery: GalleryItem[];
}

export interface VertexStatus {
  configured: boolean;
  project: string;
  location: string;
  model: string;
  authenticationHint: string;
}
