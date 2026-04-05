import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MeshGradient } from '@paper-design/shaders-react';
import { matches } from '../data/matches';
import { useStreaming } from '../context/StreamingContext';
import MatchCard from '../components/MatchCard';

export default function HomePage() {
  const liveMatches = useMemo(() => matches.filter((m) => m.status === 'live'), []);
  const featuredMatch = liveMatches[0] || matches[0];

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Hero Banner with Innovation */}
      <div className="relative h-[85vh] md:h-[95vh] w-full overflow-hidden">
        {/* Dynamic Mesh Background layer */}
        <div className="absolute inset-0 z-0 opacity-40">
          <MeshGradient 
            colors={['#e50914', '#00f2ff', '#000000', '#141414']} 
            speed={0.02}
          />
        </div>

        <img
          src={featuredMatch.thumbnail}
          alt="Featured match"
          className="absolute inset-0 w-full h-full object-cover z-0"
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
        
        {/* Futuristic HUD Elements */}
        <div className="absolute top-[20%] right-12 hidden lg:flex flex-col gap-8 z-20">
          <div className="hud-glass p-6 rounded-sm border-l-4 border-l-[#00f2ff] animate-pulse">
            <div className="text-[10px] font-black text-[#00f2ff] uppercase tracking-[0.3em] mb-2">Atmosphere</div>
            <div className="text-2xl font-black text-white italic">98% ELECTRIC</div>
          </div>
          <div className="hud-glass p-6 rounded-sm border-l-4 border-l-[#e50914]">
            <div className="text-[10px] font-black text-[#e50914] uppercase tracking-[0.3em] mb-2">Viewers</div>
            <div className="text-2xl font-black text-white italic">2.4M LIVE</div>
          </div>
        </div>

        {/* Overlays */}
        <div className="absolute inset-0 netflix-gradient-side z-10" />
        <div className="absolute inset-0 netflix-gradient-hero z-10" />

        {/* Hero content */}
        <div className="absolute bottom-[15%] left-0 px-4 md:px-12 w-full max-w-3xl z-20">
          <div className="flex items-center gap-4 mb-6">
            {featuredMatch.status === 'live' && (
              <div className="flex items-center gap-3 px-3 py-1 bg-[#e50914] rounded-sm shadow-[0_0_20px_rgba(229,9,20,0.6)]">
                <div className="w-2 h-2 bg-white rounded-full animate-ping" />
                <span className="text-xs font-black text-white uppercase tracking-widest">Ultra Live</span>
              </div>
            )}
            <div className="h-[1px] w-20 bg-gradient-to-r from-[#00f2ff] to-transparent" />
            <span className="text-[#00f2ff] text-[10px] font-black uppercase tracking-[0.4em] hud-font">Stream ID: 2026-XQ</span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase italic leading-[0.9] flex flex-col">
            <span className="shimmer-text">{featuredMatch.team1.shortName}</span>
            <span className="text-2xl md:text-3xl text-[#00f2ff] opacity-80 not-italic font-light tracking-[0.5em] my-2">VERSUS</span>
            <span>{featuredMatch.team2.shortName}</span>
          </h1>

          <p className="text-white/90 text-sm md:text-xl font-medium max-w-xl mb-8 line-clamp-2 border-l-2 border-white/20 pl-6 italic">
            {featuredMatch.description}
          </p>

          <div className="flex gap-6 items-center">
            <Link
              to={`/watch/${featuredMatch.id}`}
              className="relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-white group-hover:bg-[#00f2ff] transition-colors" />
              <div className="relative px-10 py-4 text-black font-black uppercase tracking-widest text-sm flex items-center gap-3">
                <span className="text-xl">▶</span> Watch Stream
              </div>
            </Link>
            
            <button className="hud-glass px-8 py-4 text-white font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-colors flex items-center gap-3">
              <span className="text-[#00f2ff]">ⓘ</span> Intel
            </button>
          </div>
        </div>

        {/* Bottom HUD bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00f2ff] to-transparent opacity-30 z-20" />
      </div>

      {/* Rows of Content with refined spacing */}
      <div className="relative z-30 -mt-24 pb-32 space-y-12">
        <MatchRow title="🔥 Active Arena" matches={liveMatches} />
        <MatchRow title="⚡ Trending Momentum" matches={matches.slice(0, 6)} />
        <MatchRow title="🗓️ Future Clashes" matches={matches.filter(m => m.status === 'upcoming')} />
        <MatchRow title="🎬 Legend Vault" matches={matches.filter(m => m.status === 'completed')} />
      </div>
    </div>
  );
}

function MatchRow({ title, matches }) {
  if (matches.length === 0) return null;
  
  return (
    <div className="netflix-row-container">
      <h2 className="text-[#e5e5e5] text-lg md:text-2xl font-bold mb-4 hover:text-white cursor-pointer transition-colors inline-block">
        {title} <span className="text-[10px] ml-2 opacity-0 hover:opacity-100 transition-opacity">Explore All ›</span>
      </h2>
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-12 px-1 -mx-1 snap-x snap-mandatory">
        {matches.map((match) => (
          <div key={match.id} className="min-w-[280px] md:min-w-[340px] aspect-video snap-start">
            <MatchCard match={match} />
          </div>
        ))}
      </div>
    </div>
  );
}
