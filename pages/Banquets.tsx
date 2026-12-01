
import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { Link } from 'react-router-dom';

const Banquets: React.FC = () => {
  const halls = [
    {
      name: "The Pavilion Hall",
      capacity: "Up to 500 Guests",
      features: ["Grand Stage", "Central Air Conditioning", "Mood Lighting", "Spacious Dance Floor"],
      image: "https://images.unsplash.com/photo-1783314867628-220ab03cac99?auto=format&fit=crop&w=1000&q=80",
      description: "Our signature hall designed for grand weddings and corporate galas. Experience unparalleled luxury and space."
    },
    {
      name: "The Garden Pavilion",
      capacity: "Up to 200 Guests",
      features: ["Semi-Outdoor Setting", "Natural Ventilation", "Garden Views", "Ideal for Homecoming"],
      image: "https://images.unsplash.com/photo-1792409446546-16b63ef9db05?auto=format&fit=crop&w=1000&q=80",
      description: "Perfect for intimate gatherings, pre-wedding functions, and relaxed receptions with a touch of nature."
    }
  ];

  return (
    <div className="pt-24 fade-in">
      {/* Hero */}
      <div className="relative h-[40vh] bg-midnight overflow-hidden">
        <img src="https://images.unsplash.com/photo-1763429338698-439aa108e7fb?auto=format&fit=crop&w=1920&q=80" alt="Banquet hall set for an event" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <h1 className="font-serif text-5xl font-bold mb-4">Banquet & Events</h1>
          <p className="text-royalGold tracking-widest uppercase font-semibold">Exquisite Venues for your Special Day</p>
        </div>
      </div>

      <section className="py-24 bg-ivory">
        <div className="container mx-auto px-4">
          <SectionHeading subtitle="Discover Our Halls" title="Venues That Inspire" />
          
          <div className="space-y-32">
            {halls.map((hall, idx) => (
              <div key={idx} className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center`}>
                <div className="flex-1">
                  <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
                    <img src={hall.image} alt={hall.name} className="w-full h-[400px] object-cover group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute top-6 left-6 bg-royalGold text-white px-4 py-1 text-xs font-bold tracking-widest rounded-full">
                      {hall.capacity}
                    </div>
                  </div>
                </div>
                <div className="flex-1 space-y-6">
                  <h3 className="font-serif text-4xl font-bold text-deepCharcoal">{hall.name}</h3>
                  <p className="text-ashGray text-lg leading-relaxed">{hall.description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    {hall.features.map((f, i) => (
                      <div key={i} className="flex items-center space-x-2 text-darkSlate text-sm">
                        <span className="text-royalGold">●</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/contact" className="inline-block mt-4 bg-royalGold hover:bg-darkGold text-white px-8 py-4 rounded font-bold transition-all uppercase text-xs tracking-widest">
                    CHECK AVAILABILITY
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages teaser */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-champagne/40 rounded-3xl p-12 text-center border border-royalGold/10">
            <h3 className="font-serif text-3xl font-bold mb-6">Wedding Packages</h3>
            <p className="text-ashGray max-w-2xl mx-auto mb-10 leading-relaxed">
              We offer comprehensive wedding packages including menu selection, hall decorations, cake structure, and more. Our team is dedicated to handling every detail so you can enjoy your moment.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-white px-6 py-3 rounded-full shadow-sm text-sm font-semibold text-royalGold">Custom Menus</span>
              <span className="bg-white px-6 py-3 rounded-full shadow-sm text-sm font-semibold text-royalGold">Event Coordination</span>
              <span className="bg-white px-6 py-3 rounded-full shadow-sm text-sm font-semibold text-royalGold">Bridal Dressing Rooms</span>
              <span className="bg-white px-6 py-3 rounded-full shadow-sm text-sm font-semibold text-royalGold">Photography Support</span>
            </div>
            <Link to="/contact" className="mt-12 inline-block border-2 border-royalGold text-royalGold hover:bg-royalGold hover:text-white px-10 py-4 rounded-full font-bold transition-all text-sm tracking-widest">
              REQUEST BROCHURE
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Banquets;
