
import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="pt-24 fade-in">
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4">
          <SectionHeading subtitle="Our Story" title="Luxury Reimagined in Weliweriya" />
          
          <div className="max-w-4xl mx-auto text-center mb-20">
            <p className="text-xl text-darkSlate leading-relaxed font-light mb-8 italic">
              "We believe that every celebration deserves a touch of royalty, regardless of its scale."
            </p>
            <p className="text-ashGray leading-relaxed mb-6">
              Established with a vision to redefine hospitality in the Gampaha district, White Palace Hotel & Banquets has grown to become a cornerstone of luxury and reliability in Weliweriya. For years, we have hosted countless weddings, corporate functions, and family milestones, earning the trust of our local community and beyond.
            </p>
            <p className="text-ashGray leading-relaxed">
              Our commitment goes beyond providing a venue; we provide an experience. From our meticulously crafted culinary offerings to our elegantly designed spaces, every detail at White Palace is intended to create lasting memories for you and your guests.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img src="https://images.unsplash.com/photo-1742844552193-2fd3425cd26d?auto=format&fit=crop&w=1000&q=80" alt="Hotel Interior" className="w-full h-auto hover:scale-105 transition-transform duration-1000" />
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-serif font-bold text-deepCharcoal mb-4">Our Mission</h3>
                <p className="text-ashGray leading-relaxed">To provide premium, affordable, and elegant hospitality solutions that exceed client expectations through exceptional service and attention to detail.</p>
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-deepCharcoal mb-4">Our Values</h3>
                <ul className="space-y-3">
                  {["Integrity & Transparency", "Excellence in Service", "Traditional Hospitality", "Continuous Innovation"].map((v, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <div className="w-1.5 h-1.5 bg-royalGold rounded-full"></div>
                      <span className="text-darkSlate font-medium">{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-champagne/30">
        <div className="container mx-auto px-4 text-center">
          <h3 className="font-serif text-3xl mb-8">Why Choose Us?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Elegant Ambiance", desc: "Thoughtfully designed interiors that blend classic elegance with modern comfort." },
              { title: "Affordable Luxury", desc: "Competitive pricing packages that don't compromise on quality or service." },
              { title: "Prime Location", desc: "Easily accessible venue on New Kandy Road with ample parking for guests." }
            ].map((item, i) => (
              <div key={i} className="p-8 bg-white rounded-xl shadow-sm border border-royalGold/10">
                <h4 className="font-bold text-royalGold uppercase tracking-widest text-sm mb-4">{item.title}</h4>
                <p className="text-ashGray text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
