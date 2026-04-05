import { useState } from 'react';
import { useStreaming } from '../context/StreamingContext';

export default function PaymentModal({ match, onClose, onSuccess }) {
  const { purchaseMatch, userBalance } = useStreaming();
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState('confirm'); // confirm | processing | success

  const handlePayment = async () => {
    if (userBalance < match.price) return;
    setStep('processing');
    setProcessing(true);
    // Simulate payment processing delay
    await new Promise((res) => setTimeout(res, 1800));
    const ok = purchaseMatch(match);
    setProcessing(false);
    if (ok) {
      setStep('success');
      setTimeout(() => {
        onSuccess?.();
        onClose();
      }, 1200);
    } else {
      setStep('confirm');
    }
  };

  const insufficient = userBalance < match.price;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-[#181818] rounded-md overflow-hidden shadow-2xl border border-white/10">
        <div className="p-8">
          {step === 'confirm' && (
            <>
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">
                    Unlock <span className="netflix-red">Match</span>
                  </h2>
                  <p className="text-[#e5e5e5] opacity-60 text-xs mt-1 font-bold uppercase tracking-widest">Premium Content</p>
                </div>
                <button
                  onClick={onClose}
                  className="text-[#e5e5e5] hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Match info */}
              <div className="bg-white/5 rounded p-6 mb-8 border border-white/5">
                <div className="flex items-center justify-center gap-6">
                  <div className="text-center">
                    <div className="text-4xl mb-2">{match.team1.logo}</div>
                    <div className="font-black text-white text-sm uppercase">{match.team1.shortName}</div>
                  </div>
                  <div className="text-white/20 font-black text-xl italic">VS</div>
                  <div className="text-center">
                    <div className="text-4xl mb-2">{match.team2.logo}</div>
                    <div className="font-black text-white text-sm uppercase">{match.team2.shortName}</div>
                  </div>
                </div>
              </div>

              {/* Price breakdown */}
              <div className="space-y-4 mb-10">
                <div className="flex justify-between text-sm font-bold uppercase tracking-widest opacity-60">
                  <span className="text-white">Price</span>
                  <span className="text-white font-black">₹{match.price}</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex justify-between items-center">
                  <span className="text-white text-xs font-bold uppercase tracking-widest opacity-40">Wallet Balance</span>
                  <span className={`text-sm font-black ${insufficient ? 'text-red-600' : 'text-green-500'}`}>
                    ₹{userBalance.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={handlePayment}
                disabled={insufficient}
                className={`w-full py-4 rounded font-black text-lg uppercase tracking-widest transition-all ${
                  insufficient
                    ? 'bg-white/10 text-white/20 cursor-not-allowed'
                    : 'bg-[#e50914] text-white hover:bg-[#ff0a16] active:scale-[0.98]'
                }`}
              >
                {insufficient ? 'Insufficient Funds' : `Pay ₹${match.price}`}
              </button>
            </>
          )}

          {step === 'processing' && (
            <div className="py-20 flex flex-col items-center justify-center">
              <div className="w-16 h-16 border-4 border-[#e50914] border-t-transparent rounded-full animate-spin mb-6" />
              <p className="text-white font-black uppercase tracking-[0.2em] italic">Securing your stream...</p>
            </div>
          )}

          {step === 'success' && (
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                <span className="text-4xl text-white">✓</span>
              </div>
              <h3 className="text-3xl font-black text-white mb-2 uppercase italic tracking-tighter">Access Granted!</h3>
              <p className="text-[#e5e5e5] opacity-60 font-bold uppercase tracking-widest text-xs">Redirecting to player...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
