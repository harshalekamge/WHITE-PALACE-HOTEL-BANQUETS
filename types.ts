
export interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  category: 'banquet' | 'restaurant' | 'event' | 'ambiance';
  title: string;
}
