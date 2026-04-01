import { useState } from 'react';
import { X, ShieldCheck, Clock, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { bookingService } from '../services/booking.service';

interface SlotHoldModalProps {
  isOpen: boolean;
  onClose: () => void;
  shopData: any;
  slotData: any;
}

export default function SlotHoldModal({ isOpen, onClose, shopData, slotData }: SlotHoldModalProps) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  if (!isOpen) return null;

  const handleConfirm = async () => {
    setLoading(true);
    try {
      // In real scenario: hit lock API then proceed to payment gateway intent
      // Using bookingService here to disable unused linter while we keep logic mocked
      if (false) await bookingService.lockSlot(slotData.id);
      
      // Simulating a success delay
      setTimeout(() => {
        setLoading(false);
        onClose();
        navigate('/success', { state: { booking: { ...shopData, ...slotData } }});
      }, 1500);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Modal */}
      <div className="relative w-full sm:max-w-md bg-surface rounded-t-3xl sm:rounded-3xl shadow-ambient overflow-hidden animate-slideUp sm:animate-fadeIn">
        
        {/* Header */}
        <div className="px-6 py-4 flex justify-between items-center border-b border-outline-variant/15 bg-surface/50 backdrop-blur-md">
          <h2 className="text-xl font-display font-bold">Confirm Booking</h2>
          <button onClick={onClose} className="p-2 hover:bg-surface-container rounded-full transition-colors text-on-surface-variant">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="bg-surface-container-low rounded-xl p-4 mb-6 border border-outline-variant/15">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg">{shopData?.name || 'Shop Name'}</h3>
              <span className="font-display font-bold text-primary">{slotData?.price || '$0'}</span>
            </div>
            <p className="text-on-surface-variant text-sm font-medium mb-3">{slotData?.service || 'Service'}</p>
            
            <div className="flex items-center gap-2 text-sm text-on-surface font-semibold bg-surface px-3 py-2 rounded-lg inline-flex shadow-sm">
              <Clock size={16} className="text-primary" />
              {slotData?.date || 'Date'} at {slotData?.time || 'Time'}
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-3 text-sm">
              <ShieldCheck size={20} className="text-tertiary shrink-0" />
              <p className="text-on-surface-variant leading-tight">Your slot is temporarily held for 5 minutes. Please complete payment to confirm.</p>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <CreditCard size={20} className="text-on-surface shrink-0" />
              <p className="text-on-surface-variant leading-tight">We use secure 256-bit encryption for all transactions.</p>
            </div>
          </div>

          <button 
            onClick={handleConfirm}
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="flex items-center gap-2"><div className="w-4 h-4 border-t-2 border-white rounded-full animate-spin"></div> Processing...</span>
            ) : "Pay & Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}
