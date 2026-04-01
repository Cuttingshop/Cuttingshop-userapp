import { useState } from 'react';
import { ArrowRight, KeyRound } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function OTPScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const phone = location.state?.phone || '+1 (555) 000-0000';

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-advance logic
    if (value !== '' && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    // API verification call would happen here
    navigate('/explore');
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col md:flex-row-reverse">
      {/* Visual / Brand Hero */}
      <div className="w-full md:w-5/12 hidden md:flex bg-surface-container flex-col p-12 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="relative z-10 flex-1 flex flex-col justify-center max-w-md mx-auto">
          <div className="w-16 h-16 bg-surface mb-8 rounded-full flex items-center justify-center shadow-ambient">
            <KeyRound size={28} className="text-primary" />
          </div>
          <h2 className="text-4xl font-display leading-[1.2] mb-6">Security<br/>First.</h2>
          <p className="text-on-surface-variant text-lg">We encrypt all sessions identically for every client, guaranteeing maximum discretion.</p>
        </div>
      </div>

      {/* OTP Form */}
      <div className="w-full md:w-7/12 flex-1 flex flex-col justify-center p-6 sm:p-12">
        <div className="w-full max-w-md mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-display mb-3">Verify Code</h2>
            <p className="text-on-surface-variant">We've sent a 6-digit code to <span className="font-semibold text-on-surface">{phone}</span>.</p>
          </div>

          <form onSubmit={handleVerify} className="space-y-8">
            <div className="flex justify-between gap-2">
              {code.map((digit, i) => (
                <input
                  key={i}
                  id={`otp-${i}`}
                  type="text"
                  maxLength={1}
                  inputMode="numeric"
                  className="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-display font-semibold border-2 border-outline-variant/30 rounded-xl bg-surface focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-sm"
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                />
              ))}
            </div>

            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 group mt-8">
              Verify & Secure
              <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 text-center flex flex-col gap-4">
             <p className="text-on-surface-variant text-sm">Didn't receive code? <button className="text-primary font-semibold hover:underline">Resend in 30s</button></p>
             <button onClick={() => navigate('/login')} className="text-sm font-medium hover:underline text-outline">Change Phone Number</button>
          </div>
        </div>
      </div>
    </div>
  );
}
