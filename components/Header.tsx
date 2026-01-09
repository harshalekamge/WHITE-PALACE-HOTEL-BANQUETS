
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icons, BUSINESS_INFO } from '../constants';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Banquets', path: '/banquets' },
    { name: 'Dining', path: '/dining' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-ivory shadow-md py-3">
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <Link to="/" className="flex flex-col group">
          <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-deepCharcoal">
            WHITE PALACE
          </span>
          <span className="text-[10px] tracking-[0.2em] font-medium text-royalGold">
            HOTEL & BANQUETS
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium hover:text-royalGold transition-colors ${
                location.pathname === link.path 
                  ? 'text-royalGold' 
                  : 'text-darkSlate'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-elegantGold hover:bg-darkGold text-white px-6 py-2 rounded-full text-sm font-semibold shadow-sm transition-transform active:scale-95"
          >
            BOOK NOW
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-royalGold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {isMobileMenuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <>
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-ivory border-t border-champagne shadow-xl py-6 px-4 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-lg font-medium py-2 border-b border-champagne/50 last:border-0 ${location.pathname === link.path ? 'text-royalGold' : 'text-darkSlate'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="bg-royalGold text-white text-center py-4 rounded-lg font-bold shadow-lg mt-4"
          >
            BOOK A HALL
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
