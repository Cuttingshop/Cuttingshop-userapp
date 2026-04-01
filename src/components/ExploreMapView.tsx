import { useState, useMemo, useEffect } from 'react';
import { Navigation, List } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface ExploreMapViewProps {
  onToggleView: () => void;
  shops: any[];
}

// A simple component to re-center the map if the props change
function ChangeView({ center, zoom }: { center: [number, number], zoom: number }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

// Custom Leaflet icon styled to match our design system
const createCustomIcon = (isSelected: boolean, shopName: string) => {
  const bgColor = isSelected ? 'bg-primary text-on-primary scale-110 z-50' : 'bg-surface text-on-surface opacity-90 scale-100 z-10';
  const iconHtml = `
    <div class="relative flex flex-col items-center">
      <div class="p-2 rounded-full shadow-ambient transition-all duration-300 ${bgColor}">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${isSelected ? 'fill-primary text-on-primary' : 'text-primary'}"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
      </div>
      ${isSelected ? `<span class="mt-1 font-bold text-sm bg-surface/90 backdrop-blur-sm px-2 py-0.5 rounded shadow-sm whitespace-nowrap text-on-surface">${shopName}</span>` : ''}
    </div>
  `;

  return new L.DivIcon({
    html: iconHtml,
    className: 'custom-leaflet-icon',
    iconSize: [40, 40],
    iconAnchor: [20, 20] // center it perfectly over the coordinates
  });
};

export default function ExploreMapView({ onToggleView, shops }: ExploreMapViewProps) {
  const [selectedShop, setSelectedShop] = useState<any>(shops[0] || null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const centerPosition: [number, number] = useMemo(() => {
    if (shops.length > 0 && shops[0].lat && shops[0].lng) {
      return [shops[0].lat, shops[0].lng];
    }
    return [40.7128, -74.0060]; // Default NY
  }, [shops]);

  return (
    <div className="relative flex-1 w-full h-[calc(100vh-80px)] bg-surface-container-high overflow-hidden z-0">
      
      {/* View Toggle Floating Button */}
      <button 
        onClick={onToggleView}
        className="absolute top-6 right-6 z-[1000] bg-surface text-on-surface p-3 rounded-full shadow-elevated hover:bg-surface-container transition-colors flex items-center gap-2"
      >
        <List size={20} />
        <span className="font-semibold pr-2 hidden sm:inline">List View</span>
      </button>

      {/* Render the Leaflet Map */}
      <div className="absolute inset-0 z-0 bg-skeleton">
        {isClient && (
          <MapContainer 
            center={centerPosition} 
            zoom={13} 
            style={{ width: '100%', height: '100%', zIndex: 0 }}
            zoomControl={false}
          >
            {/* CARTO Voyager maps are muted and match our Material 3 design system well */}
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            />
            
            {shops.map((shop) => {
              if (shop.lat && shop.lng) {
                return (
                  <Marker
                    key={shop.id}
                    position={[shop.lat, shop.lng]}
                    icon={createCustomIcon(selectedShop?.id === shop.id, shop.name)}
                    eventHandlers={{
                      click: () => setSelectedShop(shop),
                    }}
                  />
                );
              }
              return null;
            })}

            <ChangeView center={centerPosition} zoom={13} />
          </MapContainer>
        )}
      </div>

      {/* Selected Shop Bottom Card */}
      {selectedShop && (
        <div className="absolute bottom-24 md:bottom-8 left-4 right-4 md:left-auto md:right-8 md:w-96 z-[1000] animate-slideUp pointer-events-auto">
          <div className="card-elevated p-4 flex gap-4">
            <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0">
              <img src={selectedShop.image} alt={selectedShop.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-bold text-lg leading-tight">{selectedShop.name}</h3>
                <p className="text-on-surface-variant text-sm mt-0.5">{selectedShop.address}</p>
                <div className="flex items-center gap-1 mt-1">
                   <span className="text-tertiary">★</span>
                   <span className="font-bold text-sm">{selectedShop.rating}</span>
                </div>
              </div>
              <button 
                onClick={() => window.location.href = `/shop/${selectedShop.id}`}
                className="self-end py-1.5 px-4 bg-primary text-on-primary text-sm font-semibold rounded-lg hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-sm"
              >
                View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compass / Nav decoration */}
      <div className="absolute bottom-24 md:bottom-8 left-4 z-[1000] bg-surface/80 backdrop-blur-md p-3 rounded-full shadow-ambient cursor-pointer hover:bg-surface">
         <Navigation size={20} className="text-primary" />
      </div>

    </div>
  );
}
