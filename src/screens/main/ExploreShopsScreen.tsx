import { useState, useEffect } from 'react';
import { Search, MapPin, SlidersHorizontal, Star, Map as MapIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ExploreMapView from '../../components/ExploreMapView';
import { shopService } from '../../services/shop.service';

export default function ExploreShopsScreen() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [shops, setShops] = useState<any[]>([]);

  useEffect(() => {
    const fetchShops = async () => {
      try {
        const data = await shopService.getShops();
        setShops(data.shops || []);
      } catch (err) {
        // Fallback for UI if backend empty
        setShops([
          {
            id: 1, name: "The Velvet Chair", rating: 4.9, reviews: 128,
            address: "124 Luxury Ave, Downtown", image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=800",
            services: ["Haircut", "Hot Towel Shave", "Beard Trim"],
            lat: 40.7128, lng: -74.0060
          },
          {
            id: 2, name: "Iron & Oak Grooming", rating: 4.8, reviews: 94,
            address: "88 Industrial Way, Westside", image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800",
            services: ["Classic Haircut", "Skin Fade"],
            lat: 40.7150, lng: -74.0100
          },
          {
            id: 3, name: "Clipper & Blade Co.", rating: 4.7, reviews: 211,
            address: "45 Heritage St, Old Town", image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800",
            services: ["Executive Grooming", "Coloring"],
            lat: 40.7100, lng: -74.0150
          }
        ]);
      } finally {
        // setLoading(false);
      }
    };
    fetchShops();
  }, []);

  if (viewMode === 'map') {
    return <ExploreMapView shops={shops} onToggleView={() => setViewMode('list')} />;
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* MainLayout handles the global sticky header now, so we remove the duplicate here */}

      <main className="px-6 mt-6">
        {/* Search Bar - Atmospheric */}
        <div className="flex gap-3 mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
            <input 
              type="text" 
              placeholder="Find a stylist, shop, or service..."
              className="input-atmospheric pl-12"
            />
          </div>
          <button className="w-14 bg-surface-container-high rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-surface-dim transition-colors">
            <SlidersHorizontal size={22} />
          </button>
        </div>

        {/* Categories / Tonal Depth */}
        <section className="mb-12">
          <h2 className="text-2xl font-display mb-6">Featured Styles</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6">
            <div className="slot-selected whitespace-nowrap">All Shops</div>
            <div className="slot-available whitespace-nowrap">Haircut</div>
            <div className="slot-available whitespace-nowrap">Beard Trim</div>
            <div className="slot-available whitespace-nowrap">Hot Towel</div>
            <div className="slot-available whitespace-nowrap">Coloring</div>
          </div>
        </section>

        {/* Shop List */}
        <section>
          <h2 className="text-2xl font-display mb-8">Near You</h2>
          <div className="flex flex-col space-y-8">
            {shops.map((shop) => (
              <div key={shop.id} onClick={() => navigate(`/shop/${shop.id}`)} className="card-elevated group cursor-pointer">
                {/* Asymmetric Image Layout */}
                <div className="relative h-64 w-full">
                  <img src={shop.image} alt={shop.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
                  
                  {/* Floating badge */}
                  <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1 text-sm font-semibold text-on-surface">
                    <Star size={14} className="fill-tertiary text-tertiary" />
                    <span>{shop.rating}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-display font-semibold mb-1 group-hover:text-primary transition-colors">{shop.name}</h3>
                  <p className="text-on-surface-variant flex items-center gap-1.5 text-sm mb-4">
                    <MapPin size={16} className="text-outline" /> {shop.address}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {shop.services.map((service: string, idx: number) => (
                      <span key={idx} className="bg-surface-container text-on-surface-variant text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-md">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Floating Action Button for Map View */}
      <button 
        onClick={() => setViewMode('map')}
        className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 btn-primary flex items-center gap-2 shadow-ambient z-[50]"
      >
        <MapIcon size={18} />
        Map View
      </button>
    </div>
  );
}
