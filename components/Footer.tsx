
import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO, Icons } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-midnight text-softGray pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About Section */}
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-2xl font-bold text-white mb-1">WHITE PALACE</h3>
              <p className="text-royalGold text-xs tracking-widest font-semibold uppercase">Hotel & Banquets</p>
            </div>
            <p className="text-ashGray text-sm leading-relaxed">
              Excellence in hospitality and event management. We craft unforgettable memories with luxury, elegance, and traditional Sri Lankan warmth.
            </p>
            <div className="flex space-x-4">
              <a href={BUSINESS_INFO.facebook} target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-royalGold p-3 rounded-full transition-all text-white">
                <Icons.Facebook />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white font-serif text-xl border-b border-white/10 pb-2">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-royalGold transition-colors">About Our Hotel</Link></li>
              <li><Link to="/banquets" className="hover:text-royalGold transition-colors">Banquet Packages</Link></li>
              <li><Link to="/dining" className="hover:text-royalGold transition-colors">Dining & Restaurant</Link></li>
              <li><Link to="/gallery" className="hover:text-royalGold transition-colors">Our Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-royalGold transition-colors">Book Your Event</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-white font-serif text-xl border-b border-white/10 pb-2">Contact Us</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start space-x-3">
                <div className="text-royalGold mt-1"><Icons.MapPin /></div>
                <p>{BUSINESS_INFO.address}</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="text-royalGold mt-1"><Icons.Phone /></div>
                <div>
                  {BUSINESS_INFO.phones.map((phone, i) => (
                    <p key={i}>{phone}</p>
                  ))}
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="text-royalGold mt-1"><Icons.Clock /></div>
                <p>{BUSINESS_INFO.hours}</p>
              </div>
            </div>
          </div>

          {/* Newsletter / CTA */}
          <div className="space-y-6">
            <h4 className="text-white font-serif text-xl border-b border-white/10 pb-2">Reservation</h4>
            <p className="text-sm text-ashGray">Planning a wedding or a corporate event? Get a customized quote today.</p>
            <Link to="/contact" className="inline-block bg-royalGold hover:bg-darkGold text-white px-8 py-3 rounded-md text-sm font-bold transition-all w-full text-center">
              GET IN TOUCH
            </Link>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-ashGray">
          <p>&copy; {new Date().getFullYear()} White Palace Hotel & Banquets. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
