import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStreaming } from '../context/StreamingContext';
import { SEASON_PASS_PRICE, SEASON_PASS_FEATURES } from '../data/matches';

export default function SeasonPassPage() {
  const navigate = useNavigate();
  const { hasSeasonPass, purchaseSeasonPass, userBalance, isAdmin } = useStreaming();
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const insufficient = userBalance < SEASON_PASS_PRICE;

  const handleBuy = () => {
    purchaseSeasonPass(SEASON_PASS_PRICE);
  };

  return (
    <div className="min-h-screen bg-[#141414] pt-24 pb-20 px-4 md:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase italic tracking-tighter">
            THE ULTIMATE <span className="netflix-red">SEASON PASS</span>
          </h1>
          <p className="text-xl text-[#e5e5e5] max-w-2xl mx-auto opacity-80">
            Experience every boundary, every wicket, and every super over in stunning 4K Ultra HD.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="bg-[#181818] p-8 rounded border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-yellow-500">👑</span> Premium Features
              </h2>
              <ul className="space-y-4">
                {SEASON_PASS_FEATURES.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#e5e5e5] opacity-90">
                    <span className="text-green-500 font-bold mt-1">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white text-black p-10 rounded shadow-2xl flex flex-col items-center text-center">
            <span className="text-sm font-black uppercase tracking-[0.2em] mb-4 opacity-60">Limited Time Offer</span>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-6xl font-black">₹{SEASON_PASS_PRICE}</span>
            </div>
            <p className="text-sm font-bold opacity-50 mb-8 italic">One-time payment for the entire season</p>
            
            <button
              onClick={handleBuy}
              className={`w-full py-4 rounded font-black text-lg uppercase tracking-widest transition-all ${
                isAdmin ? 'bg-green-600 text-white cursor-default' : 'bg-[#e50914] text-white hover:bg-[#ff0a16] active:scale-[0.98]'
              }`}
            >
              {isAdmin ? 'System Access Active' : 'Coming Soon'}
            </button>
            
            <p className="mt-6 text-[10px] opacity-40 uppercase tracking-widest leading-relaxed">
              Cancel anytime. Terms and conditions apply. Streaming quality depends on your internet connection.
            </p>
          </div>
        </div>

        {/* Brand Logos / Social Proof */}
        <div className="mt-24 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 mb-8">Official Streaming Partner</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-20 grayscale brightness-200">
             <span className="text-2xl font-black italic">IPL 2025</span>
             <span className="text-2xl font-black italic">T20 WORLD</span>
             <span className="text-2xl font-black italic">CRICKET LIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
