import { useState } from 'react';
import { ArrowLeft, Star, MapPin, Clock, Share2, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SlotHoldModal from '../../components/SlotHoldModal';

export default function ShopDetailsScreen() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const services = [
    { id: 1, name: "Signature Haircut", price: "$45", duration: "45 min", description: "Classic cut with hot towel neck shave." },
    { id: 2, name: "Skin Fade", price: "$50", duration: "60 min", description: "Precision fade down to the skin." },
    { id: 3, name: "Beard Sculpture", price: "$35", duration: "30 min", description: "Trim, line up, and condition." }
  ];

  const barbers = [
    { id: 1, name: "Marcus T.", role: "Master Barber", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200" },
    { id: 2, name: "Sarah L.", role: "Senior Stylist", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200" },
    { id: 3, name: "David O.", role: "Barber", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200" }
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Immersive Header Image */}
      <div className="relative h-80 md:h-96 w-full">
        <img 
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=1200" 
          alt="The Velvet Chair"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-black/40"></div>
        
        {/* Floating Top Nav */}
        <div className="absolute top-0 inset-x-0 p-6 flex justify-between items-center text-white z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center hover:bg-black/40 transition">
            <ArrowLeft size={20} />
          </button>
          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center hover:bg-black/40 transition">
              <Share2 size={18} />
            </button>
            <button className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center shadow-lg transition transform hover:scale-105">
              <Heart size={18} className="fill-primary" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area (Tonal Lift) */}
      <div className="px-6 -mt-12 relative z-20 max-w-2xl mx-auto">
        {/* Title Card */}
        <div className="card-elevated p-6 mb-8">
          <div className="flex justify-between items-start mb-2">
            <h1 className="text-3xl font-display font-bold text-on-surface">The Velvet Chair</h1>
            <div className="flex items-center gap-1 bg-surface-container-high px-3 py-1.5 rounded-full">
              <Star size={14} className="fill-tertiary text-tertiary" />
              <span className="font-bold text-sm">4.9</span>
            </div>
          </div>
          <p className="text-on-surface-variant flex items-center gap-2 mb-4">
            <MapPin size={16} /> 124 Luxury Ave, Downtown (0.8 mi)
          </p>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-primary font-bold bg-primary/10 px-2 py-1 rounded">OPEN</span>
            <span className="text-on-surface-variant flex items-center gap-1"><Clock size={14} /> Closes at 8:00 PM</span>
          </div>
        </div>

        {/* Barbers / Staff - Horizontal Scroll */}
        <section className="mb-10">
          <h2 className="text-xl font-display font-semibold mb-4 px-2">The Team</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 pt-2 -mx-6 px-8 scrollbar-hide">
            {barbers.map(barber => (
              <div key={barber.id} className="flex flex-col items-center gap-2 min-w-[80px]">
                <div className="w-16 h-16 rounded-full overflow-hidden shadow-ambient ring-2 ring-transparent hover:ring-primary transition-all cursor-pointer">
                  <img src={barber.image} alt={barber.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold">{barber.name}</p>
                  <p className="text-xs text-on-surface-variant">{barber.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Services Menu */}
        <section>
          <h2 className="text-xl font-display font-semibold mb-6 px-2">Services Menu</h2>
          <div className="flex flex-col gap-4">
            {services.map(service => (
              <div key={service.id} className="card-base p-5 flex justify-between items-center group hover:bg-surface-container-high transition-colors cursor-pointer">
                <div>
                  <h3 className="font-bold text-lg mb-1">{service.name}</h3>
                  <p className="text-on-surface-variant text-sm mb-2 max-w-[200px] md:max-w-xs">{service.description}</p>
                  <span className="text-xs font-semibold text-outline">{service.duration}</span>
                </div>
                <div className="flex flex-col justify-between items-end h-full">
                  <span className="font-display font-bold text-xl">{service.price}</span>
                  <button 
                    onClick={() => setSelectedService(service)}
                    className="mt-4 text-primary font-semibold text-sm group-hover:underline"
                  >
                    Select
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Floating Bottom Booking Bar */}
      <div className="fixed bottom-0 inset-x-0 glass-panel border-t border-outline-variant/20 p-4 md:p-6 flex justify-between items-center z-50">
        <div>
          <p className="text-sm font-medium text-on-surface-variant">Selected</p>
          <p className="font-bold text-lg">{selectedService ? '1 Service' : '0 Services'}</p>
        </div>
        <button 
          disabled={!selectedService}
          onClick={() => setIsModalOpen(true)}
          className={`btn-primary min-w-[140px] transition-opacity ${!selectedService ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Book Time
        </button>
      </div>

      {/* Render Modal if state dictates */}
      <SlotHoldModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        shopData={{ name: 'The Velvet Chair', id: '123' }}
        slotData={selectedService ? { ...selectedService, date: 'Oct 24, 2026', time: '10:00 AM' } : null}
      />
    </div>
  );
}
