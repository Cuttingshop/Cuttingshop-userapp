import { NavLink } from 'react-router-dom';
import { Search, CalendarClock, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function BottomNav() {
  const { user } = useAuth();
  
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-xl border-t border-outline-variant/20 pb-safe z-40">
      <div className="flex justify-around items-center h-16 px-2">
        <NavLink to="/explore" className="w-full">
          {({isActive}) => (
            <div className={`flex flex-col items-center gap-1 p-2 transition-colors ${isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}>
              <Search size={22} className={isActive ? 'fill-primary/20' : ''} />
              <span className="text-[10px] font-semibold tracking-wide">Explore</span>
            </div>
          )}
        </NavLink>
        
        {user && (
          <>
            <NavLink to="/history" className="w-full">
              {({isActive}) => (
                <div className={`flex flex-col items-center gap-1 p-2 transition-colors ${isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}>
                  <CalendarClock size={22} />
                  <span className="text-[10px] font-semibold tracking-wide">Bookings</span>
                </div>
              )}
            </NavLink>
            <NavLink to="/profile" className="w-full">
              {({isActive}) => (
                <div className={`flex flex-col items-center gap-1 p-2 transition-colors ${isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}>
                  <User size={22} />
                  <span className="text-[10px] font-semibold tracking-wide">Profile</span>
                </div>
              )}
            </NavLink>
          </>
        )}
      </div>
    </div>
  );
}
