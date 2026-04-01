import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Scissors, ArrowRight, User, Mail, Phone } from 'lucide-react';

export default function SignupScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/explore');
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col md:flex-row-reverse">
      {/* Right Column: Hero / Branding */}
      <div className="w-full md:w-5/12 hidden md:flex bg-surface-container flex-col p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-tertiary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="relative z-10 flex-1 flex flex-col justify-center max-w-md mx-auto">
          <div className="w-16 h-16 bg-surface mb-8 rounded-full flex items-center justify-center shadow-ambient">
            <Scissors size={28} className="text-primary transform -rotate-12" />
          </div>
          <h2 className="text-4xl font-display leading-[1.2] mb-6">
            Join the <br/> New Standard.
          </h2>
          <p className="text-on-surface-variant text-lg">
            Create an account to book top barbers, manage your style history, and access exclusive treatments.
          </p>
        </div>
      </div>

      {/* Left Column: Auth Form */}
      <div className="w-full md:w-7/12 flex-1 flex items-center justify-center p-6 sm:p-12 relative">
        <div className="w-full max-w-md">
          {/* Mobile Header */}
          <div className="flex md:hidden items-center gap-3 mb-10">
            <Scissors size={24} className="text-primary" />
            <h1 className="text-2xl font-display font-semibold tracking-tight">ManaBarber</h1>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-display mb-3">Create Account</h2>
            <p className="text-on-surface-variant">Step into the chair. Let's get to know you.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-on-surface-variant mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
                <input
                  type="text"
                  className="input-atmospheric pl-11"
                  placeholder="Alex Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-on-surface-variant mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
                <input
                  type="email"
                  className="input-atmospheric pl-11"
                  placeholder="alex@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-on-surface-variant mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
                <input
                  type="tel"
                  className="input-atmospheric pl-11"
                  placeholder="(555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 group mt-8">
              Sign Up
              <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-on-surface-variant text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-primary font-semibold hover:underline">Log in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
