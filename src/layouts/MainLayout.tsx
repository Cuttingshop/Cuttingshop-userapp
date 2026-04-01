import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import NavigationDrawer from '../components/NavigationDrawer';
import BottomNav from '../components/BottomNav';
import { Menu, User, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function MainLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();
  
  // Conditionally hide bottom nav on specific screens where it gets in the way
  // like shop details where there's a booking bottom bar
  const hideBottomNav = location.pathname.includes('/shop/');

  return (
    <div className="min-h-screen bg-background flex flex-col relative w-full overflow-hidden">
      
      {/* Desktop Top Header & Mobile Hamburger */}
      <header className={`sticky top-0 z-50 glass-panel px-6 py-4 flex items-center justify-between ${location.pathname.includes('/shop/') ? 'hidden md:flex' : ''}`}>
        <div className="flex items-center gap-4">
          <button onClick={() => setDrawerOpen(true)} className="p-2 -ml-2 text-on-surface hover:bg-surface-container rounded-full transition-colors md:hidden">
            <Menu size={24} />
          </button>
          
          <div className="hidden md:flex flex-col">
             <span className="text-xl font-display font-semibold text-primary tracking-tight">ManaBarber</span>
          </div>

          <div className="flex md:hidden flex-col">
            <span className="text-sm text-on-surface-variant flex items-center gap-1 font-medium">
              <MapPin size={14} /> Current Location
            </span>
            <h1 className="text-xl font-display font-bold mt-1">Downtown Area</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 mr-6">
            <a href="/explore" className="text-sm font-semibold text-on-surface hover:text-primary transition-colors">Explore</a>
            {user && <a href="/history" className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">Bookings</a>}
          </nav>
          
          <button 
            onClick={() => window.location.href = user ? '/profile' : '/login'}
            className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-dim transition-colors"
          >
            {user ? <span className="font-bold text-sm tracking-widest">{user.name.charAt(0)}</span> : <User size={20} />}
          </button>
        </div>
      </header>

      {/* Main Content Viewport */}
      <main className={`flex-1 flex flex-col w-full mx-auto relative ${!hideBottomNav ? 'pb-20 md:pb-0' : ''}`}>
        <Outlet />
      </main>

      {/* Navigation Components */}
      <NavigationDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
      {!hideBottomNav && <BottomNav />}
    </div>
  );
}
