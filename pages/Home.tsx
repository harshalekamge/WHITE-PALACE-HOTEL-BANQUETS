
import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import { Icons, BUSINESS_INFO } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.pinimg.com/1200x/d9/26/9a/d9269a03a0e2b5a4d20dda51f38f56e8.jpg" 
            alt="Hero Background" 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-black/45"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <span className="text-white text-lg font-bold tracking-[0.4em] uppercase mb-4 block animate-fadeIn">
            Welcome to White Palace
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-8 drop-shadow-lg">
            Where Every Moment is a <span className="italic text-champagne">Masterpiece</span>
          </h1>
          <p className="text-lg md:text-xl text-softGray/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Luxury banquet halls, world-class dining, and premium hospitality in the heart of Weliweriya.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/banquets" className="w-full sm:w-auto bg-elegantGold hover:bg-darkGold text-white px-10 py-4 rounded-full font-bold text-sm tracking-widest transition-all hover:scale-105 shadow-xl">
              BOOK A HALL
            </Link>
            <Link to="/contact" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full font-bold text-sm tracking-widest transition-all hover:scale-105">
              CONTACT US
            </Link>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-royalGold rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-ivory">
        <div className="container mx-auto px-4">
          <SectionHeading 
            subtitle="Our Offerings"
            title="Premium Hospitality Services"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Luxury Banquet Halls",
                desc: "Spacious, elegant, and fully customizable for weddings, receptions, and corporate events.",
                img: "https://i.pinimg.com/1200x/31/60/5e/31605ebec35df8da6ab2ecbfe619b578.jpg",
                link: "/banquets"
              },
              {
                title: "Exquisite Dining",
                desc: "From family gatherings to VIP private dining, enjoy a culinary journey like no other.",
                img: "https://images.unsplash.com/photo-1742281095650-dd3c50c08772?auto=format&fit=crop&w=900&q=80",
                link: "/dining"
              },
              {
                title: "Outdoor Catering",
                desc: "Bringing our signature taste and professional service directly to your preferred venue.",
                img: "https://i.pinimg.com/736x/3a/32/be/3a32bef33093f92964aeadd3d8a66a8b.jpg",
                link: "/contact"
              }
            ].map((item, i) => (
              <div key={i} className="group bg-white overflow-hidden rounded-lg shadow-sm hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-royalGold/20">
                <div className="h-64 overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-8">
                  <h3 className="font-serif text-2xl font-bold mb-3 text-deepCharcoal group-hover:text-royalGold transition-colors">{item.title}</h3>
                  <p className="text-ashGray text-sm mb-6 leading-relaxed">{item.desc}</p>
                  <Link to={item.link} className="text-royalGold text-xs font-bold tracking-widest flex items-center group-hover:translate-x-2 transition-transform">
                    EXPLORE MORE <span className="ml-2">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-midnight text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-royalGold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { val: "15+", label: "Years Experience" },
              { val: "500+", label: "Successful Events" },
              { val: "4.0", label: "Google Rating", icon: true },
              { val: "1000+", label: "Happy Guests" }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <p className="text-royalGold text-4xl md:text-5xl font-serif font-bold">{stat.val}</p>
                <p className="text-softGray text-xs uppercase tracking-widest font-medium">{stat.label}</p>
                {stat.icon && <div className="flex justify-center mt-1"><Icons.Star filled/><Icons.Star filled/><Icons.Star filled/><Icons.Star filled/><Icons.Star /></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Hall */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <SectionHeading centered={false} subtitle="Special Venue" title="The Pavilion Hall" />
              <p className="text-darkSlate leading-relaxed text-lg">
                The jewel of our hotel, The Pavilion Hall, offers a majestic setting for your dream wedding. With high ceilings, elegant chandeliers, and a customizable stage, it provides the perfect canvas for your celebration.
              </p>
              <ul className="space-y-4">
                {["Up to 500 Guest Capacity", "Advanced Lighting & Sound System", "Private Bridal Suite", "Gourmet Buffet Options"].map((feature, i) => (
                  <li key={i} className="flex items-center space-x-3 text-ashGray">
                    <span className="text-royalGold">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link to="/banquets" className="inline-block bg-deepCharcoal text-white px-8 py-4 rounded hover:bg-royalGold transition-all font-bold tracking-widest text-xs">
                VIEW PACKAGES
              </Link>
            </div>
            <div className="flex-1 relative">
              <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl">
                <img src="https://i.pinimg.com/736x/cd/71/f4/cd71f474bb171526aa1843a9ac867094.jpg" alt="Banquet Hall" className="w-full h-auto" />
              </div>
              <div className="absolute -top-10 -right-10 w-full h-full bg-champagne rounded-lg -z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[url('https://images.unsplash.com/photo-1768851142332-75f3d1b47452?auto=format&fit=crop&w=1920&q=80')] bg-fixed bg-cover relative">
        <div className="absolute inset-0 bg-deepCharcoal/80"></div>
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-8">Ready to Start Planning?</h2>
          <p className="text-xl text-softGray max-w-2xl mx-auto mb-12">
            Contact our dedicated event planners to discuss your vision and let us bring it to life with perfection.
          </p>
          <Link to="/contact" className="bg-elegantGold hover:bg-darkGold text-white px-12 py-5 rounded-full font-bold text-sm tracking-[0.2em] transition-all hover:scale-110">
            ENQUIRE NOW
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
