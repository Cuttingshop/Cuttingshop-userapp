import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scissors, ArrowRight } from 'lucide-react';

export default function LoginScreen() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In our simplified flow, we'll just navigate to explore
    navigate('/explore');
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col md:flex-row">
      {/* Left Column: Image / Branding */}
      <div className="w-full md:w-5/12 hidden md:flex bg-surface-container flex-col p-12 relative overflow-hidden">
        {/* Subtle decorative blob */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="relative z-10 flex-1 flex flex-col justify-center max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-12 h-12 bg-primary text-on-primary rounded-2xl flex items-center justify-center transform rotate-3">
              <Scissors size={24} />
            </div>
            <h1 className="text-3xl font-display font-semibold tracking-tight text-on-surface">
              ManaBarber
            </h1>
          </div>
          <h2 className="text-5xl font-display leading-[1.1] mb-6">
            Refined <br/> Grooming,<br/> <span className="text-primary italic font-serif">Tailored.</span>
          </h2>
          <p className="text-on-surface-variant text-lg">
            Experience the tactile editorial approach to booking your next signature look.
          </p>
        </div>
      </div>

      {/* Right Column: Auth Form */}
      <div className="w-full md:w-7/12 flex-1 flex items-center justify-center p-6 sm:p-12 relative">
        <div className="w-full max-w-md">
          {/* Mobile Header */}
          <div className="flex md:hidden items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-primary text-on-primary rounded-xl flex items-center justify-center transform rotate-3">
              <Scissors size={20} />
            </div>
            <h1 className="text-2xl font-display font-semibold tracking-tight">
              ManaBarber
            </h1>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-display mb-3">Welcome Back</h2>
            <p className="text-on-surface-variant">
              Enter your phone number to access your upcoming appointments.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-on-surface-variant mb-2">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none text-outline font-medium">
                  +1
                </div>
                <input
                  type="tel"
                  className="input-atmospheric pl-12"
                  placeholder="(555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  pattern="[0-9]*"
                  inputMode="numeric"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary w-full flex items-center justify-center gap-2 group"
            >
              Continue
              <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-on-surface-variant text-sm">
              New here?{" "}
              <button className="text-primary font-semibold hover:underline">
                Create an account
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
