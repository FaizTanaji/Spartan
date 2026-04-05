import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStreaming } from '../context/StreamingContext';
import PaymentModal from './PaymentModal';

export default function MatchCard({ match }) {
  const navigate = useNavigate();
  const { isMatchUnlocked } = useStreaming();
  const [showPayment, setShowPayment] = useState(false);

  const unlocked = isMatchUnlocked(match.id);

  const handleWatch = () => {
    if (unlocked) {
      navigate(`/watch/${match.id}`);
    } else {
      setShowPayment(true);
    }
  };

  return (
    <>
      <div 
        onClick={handleWatch}
        className="relative group cursor-pointer w-full h-full"
      >
        {/* Animated Neon Aura */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#e50914] to-[#00f2ff] rounded-sm blur opacity-0 group-hover:opacity-30 transition duration-500 group-hover:duration-200" />
        
        <div className="relative w-full h-full rounded-sm overflow-hidden bg-[#181818] shadow-2xl transition-all duration-300 group-hover:-translate-y-2">
          {/* Thumbnail */}
          <img
            src={match.thumbnail}
            alt={`${match.team1.shortName} vs ${match.team2.shortName}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={(e) => {
              const randomSports = [
                'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1200&q=80',
                'https://images.unsplash.com/photo-1540747913346-19e3adca174f?w=1200&q=80',
                'https://images.unsplash.com/photo-1508344928928-7165b67de128?w=1200&q=80',
                'https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=1200&q=80'
              ];
              e.target.src = randomSports[Math.floor(Math.random() * randomSports.length)];
            }}
          />

          {/* Hover HUD Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between z-10">
            <div className="flex justify-between items-start">
              <div className="hud-glass px-2 py-1 rounded-sm">
                <span className="text-[8px] font-black text-[#00f2ff] uppercase tracking-widest hud-font">Signal: Encrypted</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                <span className="text-xs ml-0.5">▶</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                <span className="text-green-500">98% Match</span>
                <span className="text-[#00f2ff]">{match.status === 'live' ? 'LIVE' : 'ULTRA HD'}</span>
              </div>

              <div className="text-white text-lg font-black italic uppercase tracking-tighter leading-none">
                {match.team1.shortName} <span className="text-white/30 text-xs not-italic">VS</span> {match.team2.shortName}
              </div>

              <div className="flex items-center gap-3">
                <div className="h-[2px] flex-1 bg-white/10 overflow-hidden">
                  <div className="h-full bg-[#00f2ff] w-[70%] animate-pulse" />
                </div>
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest hud-font">Intel</span>
              </div>

              {!unlocked && (
                <div className="text-[10px] font-black text-[#e50914] uppercase tracking-[0.2em] pt-1">
                  Premium Access Required
                </div>
              )}
            </div>
          </div>

          {/* Persistent Team Indicators */}
          <div className="absolute bottom-0 left-0 right-0 h-1 flex z-20">
            <div className="flex-1 bg-[#e50914]" />
            <div className="flex-1 bg-[#00f2ff]" />
          </div>

          {/* Status Badges */}
          <div className="absolute top-2 left-2 flex gap-1 z-20">
            {match.status === 'live' && (
              <div className="bg-[#e50914] text-[8px] font-black text-white px-2 py-0.5 rounded-sm uppercase tracking-widest shadow-[0_0_10px_rgba(229,9,20,0.5)]">
                Live
              </div>
            )}
          </div>
        </div>
      </div>

      {showPayment && (
        <PaymentModal
          match={match}
          onClose={() => setShowPayment(false)}
          onSuccess={() => navigate(`/watch/${match.id}`)}
        />
      )}
    </>
  );
}
