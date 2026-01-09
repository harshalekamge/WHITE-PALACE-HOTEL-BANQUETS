
import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { GalleryImage } from '../types';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'banquet' | 'restaurant' | 'event'>('all');

  const images: GalleryImage[] = [
    { id: 1, category: 'banquet', url: 'https://picsum.photos/id/249/800/800', title: 'Grand Hall Decor' },
    { id: 2, category: 'restaurant', url: 'https://picsum.photos/id/493/800/600', title: 'Main Dining Area' },
    { id: 3, category: 'event', url: 'https://picsum.photos/id/652/800/1000', title: 'Wedding Reception' },
    { id: 4, category: 'banquet', url: 'https://picsum.photos/id/324/800/800', title: 'Pavilion Entrance' },
    { id: 5, category: 'restaurant', url: 'https://picsum.photos/id/42/800/800', title: 'Gourmet Dish' },
    { id: 6, category: 'event', url: 'https://picsum.photos/id/296/800/600', title: 'Poruwa Ceremony' },
    { id: 7, category: 'banquet', url: 'https://picsum.photos/id/180/800/800', title: 'Stage Setup' },
    { id: 8, category: 'restaurant', url: 'https://picsum.photos/id/111/800/600', title: 'VIP Room' },
    { id: 9, category: 'event', url: 'https://picsum.photos/id/312/800/800', title: 'Outdoor Buffet' },
  ];

  const filteredImages = filter === 'all' ? images : images.filter(img => img.category === filter);

  return (
    <div className="pt-24 fade-in">
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4">
          <SectionHeading subtitle="Visual Journey" title="Our Palace in Pictures" />
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['all', 'banquet', 'restaurant', 'event'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`px-8 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all ${
                  filter === f 
                    ? 'bg-royalGold text-white shadow-lg' 
                    : 'bg-white text-ashGray hover:text-royalGold'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredImages.map((img) => (
              <div key={img.id} className="relative group overflow-hidden rounded-xl bg-white shadow-md">
                <img src={img.url} alt={img.title} className="w-full h-auto transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
                  <p className="text-royalGold text-xs tracking-widest uppercase font-bold mb-2">{img.category}</p>
                  <h4 className="font-serif text-xl font-bold">{img.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
