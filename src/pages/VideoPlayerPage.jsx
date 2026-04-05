import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { matches } from '../data/matches';
import { useStreaming } from '../context/StreamingContext';
import LiveBadge from '../components/LiveBadge';
import PaymentModal from '../components/PaymentModal';

export default function VideoPlayerPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isMatchUnlocked } = useStreaming();

  const match = matches.find((m) => m.id === id);
  const videoRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showPayment, setShowPayment] = useState(false);
  const [quality, setQuality] = useState('HD');
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const controlsTimerRef = useRef(null);

  const unlocked = match ? isMatchUnlocked(match.id) : false;

  useEffect(() => {
    if (!match) navigate('/');
  }, [match, navigate]);

  useEffect(() => {
    const resetTimer = () => {
      setShowControls(true);
      clearTimeout(controlsTimerRef.current);
      controlsTimerRef.current = setTimeout(() => {
        if (playing) setShowControls(false);
      }, 3000);
    };
    document.addEventListener('mousemove', resetTimer);
    document.addEventListener('touchstart', resetTimer);
    return () => {
      document.removeEventListener('mousemove', resetTimer);
      document.removeEventListener('touchstart', resetTimer);
      clearTimeout(controlsTimerRef.current);
    };
  }, [playing]);

  const handleVideoError = () => {
    setVideoError(true);
    setPlaying(false);
  };

  if (!match) return null;

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(() => {
        handleVideoError();
      });
    }
    setPlaying(!playing);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e) => {
    if (!videoRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = x / rect.width;
    videoRef.current.currentTime = pct * duration;
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) videoRef.current.volume = val;
    setMuted(val === 0);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const newMuted = !muted;
    videoRef.current.muted = newMuted;
    setMuted(newMuted);
  };

  const toggleFullscreen = () => {
    const el = document.getElementById('player-container');
    if (!document.fullscreenElement) {
      el?.requestFullscreen();
      setFullscreen(true);
    } else {
      document.exitFullscreen();
      setFullscreen(false);
    }
  };

  const skip = (secs) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.max(0, Math.min(duration, currentTime + secs));
  };

  const formatTime = (t) => {
    if (!t || isNaN(t)) return '0:00';
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="min-h-screen bg-[#050505] pt-24 pb-20 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Back navigation */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-[#e5e5e5] opacity-60 hover:opacity-100 transition-all text-xs font-bold uppercase tracking-widest"
          >
            <span>←</span> Back
          </button>
          <div className="h-4 w-[1px] bg-white/10" />
          <span className="text-white text-xs font-black uppercase italic tracking-tighter">
            {match.team1.shortName} vs {match.team2.shortName}
          </span>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
          {/* Main player column */}
          <div className="xl:col-span-2">
            {/* Player */}
            {unlocked ? (
              <div
                id="player-container"
                className="relative bg-[#111] rounded-sm overflow-hidden group shadow-2xl border border-white/5"
                style={{ aspectRatio: '16/9' }}
              >
                {!videoError ? (
                  <video
                    ref={videoRef}
                    src={match.videoUrl}
                    className="w-full h-full object-contain"
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                    onEnded={() => setPlaying(false)}
                    onError={handleVideoError}
                    onClick={togglePlay}
                    playsInline
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a] p-8 text-center">
                    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                      <span className="text-4xl">⚠️</span>
                    </div>
                    <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-2">Signal Lost</h3>
                    <p className="text-[#e5e5e5] opacity-60 text-sm font-bold uppercase tracking-widest max-w-xs">
                      The secure stream could not be established. Please try again later or check your connection.
                    </p>
                    <button 
                      onClick={() => { setVideoError(false); setPlaying(false); }}
                      className="mt-8 px-8 py-3 bg-white text-black font-black uppercase tracking-widest text-xs hover:bg-[#00f2ff] transition-colors"
                    >
                      Retry Connection
                    </button>
                  </div>
                )}

                {/* Play/Pause center indicator */}
                {!playing && !videoError && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                      <span className="text-4xl text-white ml-2">▶</span>
                    </div>
                  </div>
                )}

                {/* Controls overlay */}
                {!videoError && (
                  <div
                    className={`absolute inset-0 flex flex-col justify-between p-6 transition-opacity duration-500 ${
                      showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                    style={{
                      background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 40%, rgba(0,0,0,0.3) 100%)',
                    }}
                  >
                    {/* Top bar */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="bg-[#e50914] px-2 py-0.5 rounded-sm shadow-[0_0_10px_rgba(229,9,20,0.4)]">
                          <span className="text-[10px] font-black text-white uppercase tracking-widest">Ultra Live</span>
                        </div>
                        <span className="text-white text-sm font-black uppercase italic tracking-tighter">
                          {match.team1.shortName} <span className="text-white/40 not-italic mx-1">v</span> {match.team2.shortName}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <button
                            onClick={() => setShowQualityMenu(!showQualityMenu)}
                            className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-sm text-[10px] font-black text-white uppercase tracking-widest transition-all border border-white/10"
                          >
                            {quality}
                          </button>
                          {showQualityMenu && (
                            <div className="absolute top-full right-0 mt-2 bg-[#141414] border border-white/10 rounded-sm overflow-hidden min-w-[100px] shadow-2xl z-50">
                              {['4K', 'FHD', 'HD', 'SD'].map((q) => (
                                <button
                                  key={q}
                                  onClick={() => { setQuality(q); setShowQualityMenu(false); }}
                                  className={`block w-full px-4 py-2 text-[10px] font-black text-left uppercase tracking-widest transition-all ${
                                    quality === q ? 'text-[#00f2ff] bg-white/5' : 'text-white/60 hover:text-white hover:bg-white/5'
                                  }`}
                                >
                                  {q}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Bottom controls */}
                    <div>
                      {/* Progress bar */}
                      <div
                        className="w-full h-1 bg-white/10 rounded-full mb-6 cursor-pointer group/progress relative overflow-hidden"
                        onClick={handleSeek}
                      >
                        <div
                          className="h-full bg-gradient-to-r from-[#e50914] to-[#00f2ff] transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-6">
                          <button
                            onClick={togglePlay}
                            className="text-white hover:text-[#00f2ff] transition-colors text-2xl"
                          >
                            {playing ? '⏸' : '▶'}
                          </button>
                          <div className="flex items-center gap-4">
                            <button onClick={() => skip(-10)} className="text-white/60 hover:text-white transition-colors">⏪</button>
                            <button onClick={() => skip(10)} className="text-white/60 hover:text-white transition-colors">⏩</button>
                          </div>
                          <div className="flex items-center gap-3 group/volume relative">
                            <button onClick={toggleMute} className="text-white hover:text-[#00f2ff] transition-colors">
                              {muted || volume === 0 ? '🔇' : '🔊'}
                            </button>
                            <input
                              type="range"
                              min="0"
                              max="1"
                              step="0.1"
                              value={muted ? 0 : volume}
                              onChange={handleVolumeChange}
                              className="w-0 group-hover/volume:w-20 transition-all accent-[#00f2ff] h-1 bg-white/20 rounded-full cursor-pointer"
                            />
                          </div>
                          <div className="text-[10px] font-black text-white uppercase tracking-widest hud-font">
                            {formatTime(currentTime)} <span className="opacity-30 mx-1">/</span> {formatTime(duration)}
                          </div>
                        </div>
                        <button
                          onClick={toggleFullscreen}
                          className="text-white hover:text-[#00f2ff] transition-colors text-xl"
                        >
                          {fullscreen ? '↙️' : '↗️'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative bg-[#111] rounded-sm overflow-hidden aspect-video border border-white/5 flex flex-col items-center justify-center p-12 text-center">
                <div className="absolute inset-0 opacity-20">
                  <img src={match.thumbnail} className="w-full h-full object-cover blur-xl" alt="" />
                </div>
                <div className="relative z-10">
                  <div className="w-20 h-20 rounded-full bg-[#e50914]/20 border border-[#e50914]/40 flex items-center justify-center mb-8 mx-auto">
                    <span className="text-3xl">🔒</span>
                  </div>
                  <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-4">Secure Stream Locked</h2>
                  <p className="text-[#e5e5e5] opacity-60 text-sm font-bold uppercase tracking-widest mb-10 max-w-sm mx-auto">
                    Access to this high-definition stream requires a digital pass.
                  </p>
                  <button
                    onClick={() => setShowPayment(true)}
                    className="px-12 py-4 bg-[#e50914] text-white font-black uppercase tracking-[0.2em] text-sm hover:bg-[#ff0a16] shadow-[0_0_30px_rgba(229,9,20,0.4)] transition-all active:scale-95"
                  >
                    Unlock Stream • ₹{match.price}
                  </button>
                </div>
              </div>
            )}

            {/* Match info below player */}
            <div className="mt-12 space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <LiveBadge status={match.status} />
                    <span className="text-[#00f2ff] text-[10px] font-black uppercase tracking-[0.3em] hud-font">Transmission Active</span>
                  </div>
                  <h1 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter leading-none mb-4">
                    {match.team1.name} <span className="text-white/20 not-italic mx-2">v</span> {match.team2.name}
                  </h1>
                  <p className="text-[#e5e5e5] opacity-60 font-bold uppercase tracking-widest text-xs">
                    📍 {match.venue} · 🕐 {match.time} IST · {match.date}
                  </p>
                </div>
                <div className="flex gap-4">
                  <button className="hud-glass px-6 py-3 text-white text-xs font-black uppercase tracking-widest hover:bg-white/5 transition-all">
                    Share Link
                  </button>
                  <button className="hud-glass px-6 py-3 text-white text-xs font-black uppercase tracking-widest hover:bg-white/5 transition-all">
                    Download Intel
                  </button>
                </div>
              </div>

              <div className="bg-white/5 p-8 rounded-sm border border-white/5">
                <h3 className="text-[10px] font-black text-[#00f2ff] uppercase tracking-[0.4em] mb-6 hud-font">Tactical Analysis</h3>
                <p className="text-[#e5e5e5] text-lg font-medium italic opacity-80 leading-relaxed max-w-3xl">
                  {match.description}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-10">
            {/* Live Score Hud */}
            {match.status !== 'upcoming' && match.score && (
              <div className="hud-glass p-8 rounded-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#00f2ff]/10 to-transparent" />
                <h3 className="text-[9px] font-black text-[#00f2ff] uppercase tracking-[0.4em] mb-8 hud-font">Live Telemetry</h3>
                
                <div className="space-y-8">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">{match.team1.shortName}</div>
                      <div className="text-3xl font-black text-white italic">{match.score.team1}</div>
                    </div>
                    <div className="text-4xl opacity-10 font-black italic">VS</div>
                    <div className="text-right">
                      <div className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">{match.team2.shortName}</div>
                      <div className="text-3xl font-black text-white italic">{match.score.team2}</div>
                    </div>
                  </div>
                  
                  <div className="pt-6 border-t border-white/5">
                    <div className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-4 hud-font">Win Probability</div>
                    <div className="h-1 w-full bg-white/5 flex rounded-full overflow-hidden">
                      <div className="h-full bg-[#e50914] w-[55%] shadow-[0_0_10px_rgba(229,9,20,0.5)]" />
                      <div className="h-full bg-[#00f2ff] w-[45%] shadow-[0_0_10px_rgba(0,242,255,0.5)]" />
                    </div>
                    <div className="flex justify-between mt-3 text-[10px] font-black italic">
                      <span className="text-[#e50914]">55% MI</span>
                      <span className="text-[#00f2ff]">45% CSK</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Highlights */}
            {match.highlights.length > 0 && (
              <div className="hud-glass p-8 rounded-sm">
                <h3 className="text-[9px] font-black text-[#00f2ff] uppercase tracking-[0.4em] mb-8 hud-font">Momentum Events</h3>
                <div className="space-y-6">
                  {match.highlights.map((h, i) => (
                    <div key={i} className="flex gap-4 group cursor-pointer">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00f2ff] mt-1.5 group-hover:scale-150 transition-transform shadow-[0_0_10px_rgba(0,242,255,0.5)]" />
                      <p className="text-white/80 text-sm font-bold uppercase italic tracking-tight group-hover:text-white transition-colors">{h}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Upcoming Matches Sidebar */}
            <div className="space-y-6">
              <h3 className="text-[9px] font-black text-white/40 uppercase tracking-[0.4em] px-2 hud-font">Next Transmissions</h3>
              {matches
                .filter((m) => m.id !== id && m.status !== 'completed')
                .slice(0, 3)
                .map((m) => (
                  <Link
                    key={m.id}
                    to={`/watch/${m.id}`}
                    className="flex gap-4 p-3 bg-white/5 hover:bg-white/10 rounded-sm border border-transparent hover:border-white/10 transition-all group"
                  >
                    <div className="w-24 aspect-video bg-[#111] rounded-sm overflow-hidden shrink-0">
                      <img 
                        src={m.thumbnail} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        alt="" 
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
                    </div>
                    <div className="py-1">
                      <div className="text-[10px] font-black text-white uppercase italic tracking-tighter leading-none mb-2">
                        {m.team1.shortName} vs {m.team2.shortName}
                      </div>
                      <div className="text-[8px] font-bold text-white/40 uppercase tracking-widest">{m.date}</div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>

      {showPayment && (
        <PaymentModal
          match={match}
          onClose={() => setShowPayment(false)}
          onSuccess={() => {
            setShowPayment(false);
            window.location.reload();
          }}
        />
      )}
    </div>
  );
}
