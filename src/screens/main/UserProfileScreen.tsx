import { User, Mail, Phone, Settings, LogOut, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function UserProfileScreen() {
  const { user, logout } = useAuth();
  
  // Simulated fallback user if backend is empty for local testing
  const displayUser = user || {
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
    phone: '+1 (555) 019-2834',
  };

  return (
    <div className="flex-1 bg-surface px-6 pt-6 pb-24 h-screen overflow-y-auto">
      <div className="mb-10 text-center flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-surface-container flex items-center justify-center mb-4 shadow-ambient relative">
          <span className="text-3xl font-display font-bold text-primary">{displayUser.name.charAt(0)}</span>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center cursor-pointer hover:bg-primary-container transition-colors shadow-ambient">
            <Settings size={14} />
          </div>
        </div>
        <h1 className="text-2xl font-display font-bold text-on-surface">{displayUser.name}</h1>
        <p className="text-on-surface-variant text-sm mt-1">{displayUser.email}</p>
      </div>

      <div className="space-y-6">
        <section>
          <h2 className="text-sm font-semibold text-outline-variant uppercase tracking-wider mb-3">Account Details</h2>
          <div className="card-elevated divide-y divide-outline-variant/15">
            <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-3">
                <User size={18} className="text-primary" />
                <span className="font-medium">Personal Information</span>
              </div>
              <ChevronRight size={18} className="text-outline" />
            </div>
            <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-primary" />
                <span className="font-medium">Email Preferences</span>
              </div>
              <ChevronRight size={18} className="text-outline" />
            </div>
            <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-primary" />
                <span className="font-medium">Phone Number</span>
              </div>
              <ChevronRight size={18} className="text-outline" />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-outline-variant uppercase tracking-wider mb-3">Preferences</h2>
          <div className="card-elevated divide-y divide-outline-variant/15">
             <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-surface-container-low transition-colors">
              <span className="font-medium">Payment Methods</span>
              <ChevronRight size={18} className="text-outline" />
            </div>
             <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-surface-container-low transition-colors">
              <span className="font-medium">Favorite Stylists</span>
              <ChevronRight size={18} className="text-outline" />
            </div>
          </div>
        </section>

        <button 
          onClick={logout} 
          className="w-full card-base p-4 mt-8 flex items-center justify-center gap-2 text-error font-semibold hover:bg-error-container/20 transition-colors"
        >
          <LogOut size={18} /> Log Out
        </button>
      </div>
    </div>
  );
}
