
import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { Icons, BUSINESS_INFO } from '../constants';
import { Review } from '../types';

const Reviews: React.FC = () => {
  const reviews: Review[] = [
    { id: 1, author: "Sudesh Perera", rating: 5, date: "1 month ago", text: "Amazing banquet hall for weddings. The staff is very professional and the food was delicious. Highly recommended for any function in Weliweriya area." },
    { id: 2, author: "Nilmini de Silva", rating: 4, date: "3 months ago", text: "We visited the family restaurant. The service was a bit slow as it was a weekend, but the food quality compensated for it. Great atmosphere." },
    { id: 3, author: "Aruna Jayasinghe", rating: 5, date: "2 weeks ago", text: "Best value for money. We had our company annual gathering here. Everything from planning to execution was perfect." },
    { id: 4, author: "Ruwan Kumara", rating: 4, date: "6 months ago", text: "Comfortable and clean. The Pavilion hall is huge and perfect for large crowds." },
    { id: 5, author: "Chaminda Hettiarachchi", rating: 5, date: "1 year ago", text: "Elegant place with good parking facilities. Recommended for family events." }
  ];

  return (
    <div className="pt-24 fade-in">
      <section className="py-20 bg-ivory min-h-screen">
        <div className="container mx-auto px-4">
          <SectionHeading subtitle="What Guests Say" title="Customer Experiences" />
          
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/3">
              <div className="bg-white p-10 rounded-2xl shadow-xl sticky top-32 border border-royalGold/10">
                <h3 className="font-serif text-3xl font-bold mb-2 text-deepCharcoal">4.0</h3>
                <div className="flex mb-4">
                  <Icons.Star filled/><Icons.Star filled/><Icons.Star filled/><Icons.Star filled/><Icons.Star />
                </div>
                <p className="text-ashGray text-sm mb-6">Based on {BUSINESS_INFO.reviewCount} Google reviews</p>
                <div className="space-y-4 mb-8">
                  {[5, 4, 3, 2, 1].map((star) => (
                    <div key={star} className="flex items-center space-x-4">
                      <span className="text-xs font-bold w-4">{star}</span>
                      <div className="flex-1 h-2 bg-ivory rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-royalGold" 
                          style={{ width: star === 5 ? '65%' : star === 4 ? '25%' : '5%' }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                <a 
                  href="https://www.google.com/maps" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block text-center bg-deepCharcoal text-white py-3 rounded-lg font-bold text-sm tracking-widest hover:bg-royalGold transition-all"
                >
                  LEAVE A REVIEW
                </a>
              </div>
            </div>

            <div className="lg:w-2/3 space-y-8">
              {reviews.map((r) => (
                <div key={r.id} className="bg-white p-8 rounded-xl shadow-sm border-l-4 border-royalGold hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-deepCharcoal">{r.author}</h4>
                      <p className="text-ashGray text-xs">{r.date}</p>
                    </div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Icons.Star key={i} filled={i < r.rating} />
                      ))}
                    </div>
                  </div>
                  <p className="text-darkSlate italic leading-relaxed">"{r.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
