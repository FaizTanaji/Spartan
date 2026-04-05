import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStreaming } from '../context/StreamingContext';

export default function Navbar() {
  const { userBalance, hasSeasonPass, resetAll, addFunds, userData, logout, paymentHistory, isAdmin } = useStreaming();
  const [isScrolled, setIsScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/season-pass', label: 'Season Pass' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-500 ${
          isScrolled ? 'bg-[#141414]' : 'bg-transparent bg-gradient-to-b from-black/70 to-transparent'
        }`}
      >
        <div className="px-4 md:px-12">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-8 lg:gap-12">
              {/* Logo */}
              <Link to="/" className="flex items-center shrink-0">
                <span className="font-black text-2xl md:text-3xl tracking-tighter netflix-red uppercase italic">
                  SPARTAN
                </span>
              </Link>

              {/* Desktop Nav */}
              <div className="hidden md:flex items-center gap-5 lg:gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`text-sm transition-colors duration-300 ${
                      isActive(link.to)
                        ? 'text-white font-bold'
                        : 'text-[#e5e5e5] hover:text-[#b3b3b3]'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right section */}
            <div className="flex items-center gap-4 md:gap-6">
              {/* Wallet / Balance */}
              <div className="hidden sm:flex items-center gap-2 text-white">
                <span className="text-lg">💰</span>
                <span className="text-sm font-bold">
                  {isAdmin ? '∞' : `₹${userBalance.toLocaleString()}`}
                </span>
              </div>

              {/* Season Pass Badge */}
              {hasSeasonPass && (
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full border border-white/20">
                  <span className="text-yellow-400 text-xs">👑</span>
                  <span className="text-white text-[10px] font-bold uppercase tracking-wider">PRO</span>
                </div>
              )}

              {/* Auth/Profile section */}
              {userData ? (
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-3 group"
                  >
                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-[#e50914] to-[#00f2ff] rounded blur opacity-40 group-hover:opacity-100 transition duration-300" />
                      <div className="relative w-8 h-8 md:w-10 md:h-10 bg-[#141414] rounded flex items-center justify-center text-white font-black text-xs md:text-sm">
                        {userData.initials}
                      </div>
                    </div>
                  </button>

                  {/* Profile HUD Dropdown */}
                  {profileOpen && (
                    <div className="absolute right-0 top-full mt-4 w-72 md:w-85 hud-glass rounded-sm z-[110] overflow-hidden">
                      {/* Decorative HUD Corners */}
                      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00f2ff]" />
                      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#e50914]" />
                      
                      {/* Header */}
                      <div className="p-6 border-b border-white/5 bg-white/5 relative">
                        <div className="flex items-center gap-4 mb-6">
                          <div className="w-14 h-14 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-white/10 rounded-sm flex items-center justify-center text-white font-black text-xl shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                            {userData.initials}
                          </div>
                          <div>
                            <div className="text-white font-black uppercase tracking-tighter italic text-lg">{userData.name}</div>
                            <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 bg-[#00f2ff] rounded-full animate-pulse" />
                              <div className="text-[#00f2ff] text-[9px] font-black uppercase tracking-[0.2em] hud-font">System Online</div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <div className="text-[8px] font-black uppercase tracking-widest opacity-40 hud-font">Credits</div>
                            <div className="text-xl font-black text-white italic">
                              {isAdmin ? '∞' : `₹${userBalance.toLocaleString()}`}
                            </div>
                          </div>
                          <div className="space-y-1">
                            <div className="text-[8px] font-black uppercase tracking-widest opacity-40 hud-font">Status</div>
                            <div className={`text-xs font-black uppercase italic ${hasSeasonPass || isAdmin ? 'text-yellow-500' : 'text-white/60'}`}>
                              {isAdmin ? 'System Admin' : hasSeasonPass ? 'Elite Member' : 'Standard'}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Payment History HUD */}
                      <div className="p-4 bg-black/40">
                        <div className="flex justify-between items-center mb-4 px-2">
                          <h4 className="text-[9px] font-black uppercase tracking-[0.3em] text-[#00f2ff] hud-font">Logs</h4>
                          <button 
                            onClick={() => addFunds(999)}
                            className="text-[8px] font-black uppercase tracking-widest bg-white/5 hover:bg-white/10 px-2 py-1 rounded-sm transition-colors border border-white/10"
                          >
                            Coming Soon
                          </button>
                        </div>
                        
                        <div className="space-y-2 max-h-[200px] overflow-y-auto pr-2 scrollbar-hide">
                          {paymentHistory.length > 0 ? (
                            paymentHistory.map((item) => (
                              <div key={item.id} className="group relative p-3 bg-white/5 border border-transparent hover:border-white/10 transition-all">
                                <div className="flex justify-between items-center relative z-10">
                                  <div className="space-y-1">
                                    <div className="text-[10px] font-black text-white uppercase tracking-tight truncate w-32">{item.description}</div>
                                    <div className="text-[8px] font-bold opacity-30 hud-font">{item.date}</div>
                                  </div>
                                  <div className={`text-xs font-black italic ${item.type === 'credit' ? 'text-[#00f2ff]' : 'text-white'}`}>
                                    {item.type === 'credit' ? '▲' : '▼'} ₹{item.amount}
                                  </div>
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="py-8 text-center opacity-20 italic text-[10px] uppercase tracking-widest">No activity logged</div>
                          )}
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="grid grid-cols-2 border-t border-white/5">
                        <button
                          onClick={() => { resetAll(); setProfileOpen(false); }}
                          className="py-4 text-[9px] font-black text-white/30 hover:text-white transition-colors uppercase tracking-[0.2em] border-r border-white/5 bg-black/40 hover:bg-black/60"
                        >
                          Clear
                        </button>
                        <button
                          onClick={() => { logout(); setProfileOpen(false); navigate('/auth'); }}
                          className="py-4 text-[9px] font-black text-[#e50914] hover:text-white transition-colors uppercase tracking-[0.2em] bg-black/40 hover:bg-[#e50914]"
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link 
                  to="/auth"
                  className="bg-[#e50914] text-white text-xs font-bold px-4 py-2 rounded uppercase tracking-widest hover:bg-[#ff0a16] transition-colors"
                >
                  Sign In
                </Link>
              )}

              {/* Mobile menu button */}
              <button
                className="md:hidden flex flex-col gap-1 ml-2"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                <div className={`w-6 h-0.5 bg-white transition-all ${mobileOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                <div className={`w-6 h-0.5 bg-white transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
                <div className={`w-6 h-0.5 bg-white transition-all ${mobileOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-[#141414] border-t border-white/10 px-4 py-6 space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`block text-lg font-bold ${
                  isActive(link.to) ? 'text-white' : 'text-[#e5e5e5] opacity-60'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {!userData && (
              <Link 
                to="/auth" 
                onClick={() => setMobileOpen(false)}
                className="block text-lg font-bold text-[#e50914]"
              >
                Sign In
              </Link>
            )}
          </div>
        )}
      </nav>
      {/* Overlay to close profile on outside click */}
      {profileOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
      )}
    </>
  );
}
