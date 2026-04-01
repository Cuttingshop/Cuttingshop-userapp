import { NavLink } from 'react-router-dom';
import { Home, CalendarClock, User as UserIcon, LogOut, Scissors, Image, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NavigationDrawer({ isOpen, onClose }: DrawerProps) {
  const { user, logout } = useAuth();

  return (
    <>
      {/* Scrim */}
      <div 
        className={`fixed inset-0 z-[60] bg-on-surface/30 backdrop-blur-md transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed top-0 bottom-0 left-0 w-80 max-w-[85vw] bg-surface z-[70] shadow-ambient transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
        <div className="p-6 pb-8 border-b border-outline-variant/15 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-primary text-on-primary rounded-xl flex items-center justify-center transform rotate-3">
              <Scissors size={20} />
            </div>
            <h2 className="text-xl font-display font-semibold text-on-surface">ManaBarber</h2>
          </div>
          <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface p-2 rounded-full hover:bg-surface-container transition-colors">
            <X size={24} />
          </button>
        </div>

        {user ? (
          <div className="px-6 py-8 border-b border-outline-variant/15 mb-4">
            <p className="font-display font-semibold text-xl mb-1">{user.name}</p>
            <p className="text-on-surface-variant text-sm">{user.email}</p>
          </div>
        ) : (
          <div className="px-6 py-8 border-b border-outline-variant/15 mb-4">
            <p className="text-on-surface-variant mb-4">Sign in to manage your appointments.</p>
            <NavLink to="/login" onClick={onClose} className="btn-primary block w-full">Sign In</NavLink>
          </div>
        )}

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          <NavLink to="/explore" onClick={onClose} className={({isActive}) => `flex items-center gap-4 px-4 py-3 rounded-lg font-medium transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'text-on-surface hover:bg-surface-container'}`}>
            <Home size={20} /> Explore Shops
          </NavLink>
          {user && (
            <>
              <NavLink to="/history" onClick={onClose} className={({isActive}) => `flex items-center gap-4 px-4 py-3 rounded-lg font-medium transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'text-on-surface hover:bg-surface-container'}`}>
                <CalendarClock size={20} /> Booking History
              </NavLink>
              <NavLink to="/photos" onClick={onClose} className={({isActive}) => `flex items-center gap-4 px-4 py-3 rounded-lg font-medium transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'text-on-surface hover:bg-surface-container'}`}>
                <Image size={20} /> My Photos
              </NavLink>
              <NavLink to="/profile" onClick={onClose} className={({isActive}) => `flex items-center gap-4 px-4 py-3 rounded-lg font-medium transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'text-on-surface hover:bg-surface-container'}`}>
                <UserIcon size={20} /> User Profile
              </NavLink>
            </>
          )}
        </nav>

        {user && (
          <div className="p-6 mt-auto">
            <button 
              onClick={() => { logout(); onClose(); }} 
              className="flex items-center gap-3 text-error hover:bg-error-container/50 px-4 py-3 rounded-lg w-full font-medium transition-colors"
            >
              <LogOut size={20} /> Log Out
            </button>
          </div>
        )}
      </div>
    </>
  );
}
