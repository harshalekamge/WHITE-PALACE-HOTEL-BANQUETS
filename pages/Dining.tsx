
import React from 'react';
import SectionHeading from '../components/SectionHeading';

const Dining: React.FC = () => {
  return (
    <div className="pt-24 fade-in">
      <div className="relative h-[40vh] bg-deepCharcoal overflow-hidden">
        <img src="https://images.unsplash.com/photo-1775480462508-373a4f259049?auto=format&fit=crop&w=1920&q=80" alt="Family restaurant dining area" className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <h1 className="font-serif text-5xl font-bold mb-4">Dining & Restaurant</h1>
          <p className="text-royalGold tracking-widest uppercase font-semibold">A Celebration of Flavors</p>
        </div>
      </div>

      <section className="py-24 bg-ivory">
        <div className="container mx-auto px-4">
          <SectionHeading subtitle="Culinary Experience" title="Taste of Excellence" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
            <div className="space-y-6">
              <h3 className="text-3xl font-serif font-bold text-deepCharcoal">Main Family Restaurant</h3>
              <p className="text-ashGray leading-relaxed">
                Our main restaurant is designed for the modern Sri Lankan family. Whether it's a casual weekend lunch or a special dinner, our diverse menu offers everything from traditional rice & curry to contemporary international favorites.
              </p>
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-royalGold">
                <p className="text-sm italic text-darkSlate">"The best place in Weliweriya for a relaxed dinner with kids. The food is fresh, flavorful, and the service is always welcoming."</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1743525700011-afac212694d7?auto=format&fit=crop&w=600&q=80" alt="Sri Lankan curries" className="rounded-lg shadow-md" />
              <img src="https://images.unsplash.com/photo-1742281095661-29de44440bb6?auto=format&fit=crop&w=600&q=80" alt="Sri Lankan breakfast platters" className="rounded-lg shadow-md" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img src="https://images.unsplash.com/photo-1769638913500-4a0b6ac4561a?auto=format&fit=crop&w=1000&q=80" alt="Private dining room" className="rounded-2xl shadow-2xl" />
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <h3 className="text-3xl font-serif font-bold text-deepCharcoal">VIP Dine-in Rooms</h3>
              <p className="text-ashGray leading-relaxed">
                Experience privacy and exclusivity in our VIP Dine-in Rooms. Perfect for business meetings, small family celebrations, or private birthday parties.
              </p>
              <ul className="space-y-3">
                {["Private Atmosphere", "Personalized Service", "Customized Menu Options", "Pre-booking Required"].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3 text-darkSlate">
                    <span className="text-royalGold text-xl">⋄</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-midnight text-white text-center">
        <div className="container mx-auto px-4">
          <h3 className="font-serif text-3xl mb-8">Takeaway & Outdoor Catering</h3>
          <p className="max-w-2xl mx-auto text-softGray mb-10">
            Love our food? You can enjoy it at home too! We offer convenient takeaway services and professional outdoor catering for parties at your residence or office.
          </p>
          <div className="flex justify-center space-x-8">
            <div className="flex flex-col items-center">
              <span className="text-royalGold text-2xl font-bold mb-2">7 AM - 10:30 PM</span>
              <span className="text-ashGray text-xs uppercase tracking-widest">Dine-in / Takeaway Hours</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dining;
