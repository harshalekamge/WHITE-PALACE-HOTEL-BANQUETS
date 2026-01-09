
import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { BUSINESS_INFO, Icons } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 fade-in">
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4">
          <SectionHeading subtitle="Get In Touch" title="Contact Us" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-12">
              <div className="bg-white p-8 rounded-2xl shadow-sm space-y-8">
                <h3 className="font-serif text-2xl font-bold">Inquiry & Reservations</h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Your Name" className="w-full bg-ivory border-transparent border-b-royalGold/20 focus:border-royalGold p-4 outline-none text-sm rounded-t" />
                    <input type="email" placeholder="Email Address" className="w-full bg-ivory border-transparent border-b-royalGold/20 focus:border-royalGold p-4 outline-none text-sm rounded-t" />
                  </div>
                  <select className="w-full bg-ivory border-transparent border-b-royalGold/20 focus:border-royalGold p-4 outline-none text-sm rounded-t text-ashGray">
                    <option>Select Inquiry Type</option>
                    <option>Wedding Booking</option>
                    <option>Corporate Event</option>
                    <option>VIP Room Reservation</option>
                    <option>Catering Service</option>
                    <option>General Inquiry</option>
                  </select>
                  <textarea placeholder="Your Message" rows={4} className="w-full bg-ivory border-transparent border-b-royalGold/20 focus:border-royalGold p-4 outline-none text-sm rounded-t"></textarea>
                  <button className="w-full bg-royalGold hover:bg-darkGold text-white py-4 rounded font-bold tracking-[0.2em] transition-all shadow-md">
                    SEND MESSAGE
                  </button>
                </form>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl text-center shadow-sm">
                  <div className="text-royalGold flex justify-center mb-3"><Icons.Phone /></div>
                  <h4 className="text-xs font-bold uppercase tracking-widest mb-2">Phone</h4>
                  <p className="text-[10px] text-ashGray">{BUSINESS_INFO.phones[0]}</p>
                  <p className="text-[10px] text-ashGray">{BUSINESS_INFO.phones[1]}</p>
                </div>
                <div className="bg-white p-6 rounded-xl text-center shadow-sm">
                  <div className="text-royalGold flex justify-center mb-3"><Icons.MapPin /></div>
                  <h4 className="text-xs font-bold uppercase tracking-widest mb-2">Address</h4>
                  <p className="text-[10px] text-ashGray">{BUSINESS_INFO.address}</p>
                </div>
                <div className="bg-white p-6 rounded-xl text-center shadow-sm">
                  <div className="text-royalGold flex justify-center mb-3"><Icons.Clock /></div>
                  <h4 className="text-xs font-bold uppercase tracking-widest mb-2">Hours</h4>
                  <p className="text-[10px] text-ashGray">{BUSINESS_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="h-full min-h-[500px] rounded-2xl overflow-hidden shadow-2xl relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4088.574707695538!2d80.02367226007047!3d7.018316703217922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2ff23511f7a2d%3A0x869f18bb59136aed!2sWhite%20Palace%20Hotel%20%26%20Banquets-%20Weliweriya!5e0!3m2!1sen!2slk!4v1766830584718!5m2!1sen!2slk" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
