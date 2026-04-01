import { CheckCircle2, Calendar, MapPin } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function BookingSuccessScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingData = location.state?.booking || {
    shopName: 'The Velvet Chair',
    service: 'Signature Haircut',
    date: 'Oct 24, 2026',
    time: '10:00 AM',
    address: '124 Luxury Ave, Downtown'
  };

  return (
    <div className="flex-1 bg-surface flex flex-col items-center justify-center p-6 h-screen relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-tertiary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center mt-[-10vh]">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 size={48} className="text-primary" />
        </div>
        
        <h1 className="text-4xl font-display font-bold mb-2 tracking-tight">Booking Confirmed</h1>
        <p className="text-on-surface-variant text-lg mb-10">You're all set for your appointment.</p>

        <div className="card-elevated w-full p-6 text-left mb-8 space-y-4">
          <div>
            <h3 className="font-bold text-xl mb-1">{bookingData.shopName}</h3>
            <p className="text-on-surface-variant text-sm font-medium">{bookingData.service}</p>
          </div>
          
          <div className="h-px w-full bg-outline-variant/20 my-4"></div>

          <div className="flex items-start gap-3">
            <Calendar size={20} className="text-primary shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-sm">{bookingData.date}</p>
              <p className="text-on-surface-variant text-sm">{bookingData.time}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3 mt-4">
            <MapPin size={20} className="text-primary shrink-0 mt-0.5" />
            <p className="font-medium text-sm text-balance leading-snug">{bookingData.address}</p>
          </div>
        </div>

        <button 
          onClick={() => navigate('/history')}
          className="btn-primary w-full flex items-center justify-center gap-2 group mb-4"
        >
          View Bookings
        </button>
      </div>
    </div>
  );
}
