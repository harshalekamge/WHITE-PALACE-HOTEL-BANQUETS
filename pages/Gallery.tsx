
import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { GalleryImage } from '../types';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'banquet' | 'restaurant' | 'event'>('all');

  const images: GalleryImage[] = [
    { id: 1, category: 'banquet', url: 'https://images.unsplash.com/photo-1768508951405-10e83c4a2872?auto=format&fit=crop&w=1000&q=80', title: 'Grand Hall Decor' },
    { id: 2, category: 'restaurant', url: 'https://images.unsplash.com/photo-1775145874070-b413fc1b38b5?auto=format&fit=crop&w=1000&q=80', title: 'Main Dining Area' },
    { id: 3, category: 'event', url: 'https://images.unsplash.com/photo-1666617710768-425d2d9088f8?auto=format&fit=crop&w=1000&q=80', title: 'Wedding Reception' },
    { id: 4, category: 'banquet', url: 'https://images.unsplash.com/photo-1677129667171-92abd8740fa3?auto=format&fit=crop&w=1000&q=80', title: 'Pavilion Entrance' },
    { id: 5, category: 'restaurant', url: 'https://images.unsplash.com/photo-1743674453123-93356ade2891?auto=format&fit=crop&w=1000&q=80', title: 'Gourmet Dish' },
    { id: 6, category: 'event', url: 'https://images.unsplash.com/photo-1720944519195-76650ee46844?auto=format&fit=crop&w=1000&q=80', title: 'Wedding Ceremony' },
    { id: 7, category: 'banquet', url: 'https://images.unsplash.com/photo-1780304264486-c46ce6344963?auto=format&fit=crop&w=1000&q=80', title: 'Stage Setup' },
    { id: 8, category: 'restaurant', url: 'https://images.unsplash.com/photo-1766812782166-e243111f703d?auto=format&fit=crop&w=1000&q=80', title: 'VIP Room' },
    { id: 9, category: 'event', url: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=80', title: 'Outdoor Buffet' },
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
