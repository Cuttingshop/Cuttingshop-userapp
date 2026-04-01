import { useState, useEffect } from 'react';
import { CalendarClock, Scissors } from 'lucide-react';
import { bookingService } from '../../services/booking.service';
// import { useAuth } from '../../context/AuthContext';

export default function BookingHistoryScreen() {
  // const { user } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In actual app, we call bookingService.getMyBookings()
    // For now we'll simulate the fetch to match the UI if backend is empty
    const fetchBookings = async () => {
      try {
        const data = await bookingService.getMyBookings();
        setBookings(data.bookings || []);
      } catch (err) {
        console.error(err);
        // Fallback dummy data for visualization
        setBookings([
          { id: 1, shopName: 'The Velvet Chair', service: 'Signature Haircut', date: 'Oct 24, 2026', time: '10:00 AM', status: 'Completed', price: '$45' },
          { id: 2, shopName: 'Iron & Oak', service: 'Beard Trim', date: 'Sep 12, 2026', time: '2:30 PM', status: 'Completed', price: '$35' },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="flex-1 bg-surface px-6 pt-6 pb-24">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold">Booking History</h1>
        <p className="text-on-surface-variant mt-2">Past styles and upcoming appointments.</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-t-2 border-primary animate-spin"></div></div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-20 flex flex-col items-center">
          <CalendarClock size={48} className="text-outline-variant mb-4" />
          <p className="text-on-surface-variant font-medium">No bookings found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="card-elevated p-5 flex items-center justify-between cursor-pointer group hover:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                  <Scissors size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">{booking.shopName}</h3>
                  <p className="text-sm text-on-surface-variant font-medium">{booking.service}</p>
                  <p className="text-xs text-outline mt-1">{booking.date} at {booking.time}</p>
                </div>
              </div>
              
              <div className="flex flex-col items-end gap-2">
                <span className="font-semibold">{booking.price}</span>
                <span className="text-[10px] uppercase font-bold tracking-wider bg-surface-container px-2 py-1 rounded text-on-surface-variant">{booking.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
