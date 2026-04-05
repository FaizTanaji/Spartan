import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { StreamingProvider, useStreaming } from './context/StreamingContext';
import Navbar from './components/Navbar';
import Notification from './components/Notification';
import HomePage from './pages/HomePage';
import VideoPlayerPage from './pages/VideoPlayerPage';
import SeasonPassPage from './pages/SeasonPassPage';
import AuthPage from './pages/AuthPage';

function ProtectedRoute({ children }) {
  const { userData } = useStreaming();
  const location = useLocation();

  if (!userData) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return children;
}

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-16 bg-[#141414]">
      <span className="text-7xl mb-6 italic font-black netflix-red">CRICKET</span>
      <h1 className="text-4xl font-black text-white mb-3">404 — Not Found</h1>
      <p className="text-[#e5e5e5] opacity-60 mb-8 font-bold uppercase tracking-widest text-xs">The page you're looking for doesn't exist.</p>
      <a href="/" className="px-8 py-3 bg-[#e50914] text-white font-bold rounded text-sm inline-block uppercase tracking-widest">
        ← Back to Home
      </a>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#141414] border-t border-white/5 mt-20 pb-20 pt-10 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 opacity-40">
          <div className="flex items-center gap-2">
            <span className="font-black text-xl italic tracking-tighter netflix-red">CRICKET LIVE</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em]">
            {['Home', 'Season Pass', 'Terms', 'Privacy', 'Help'].map((item) => (
              <a key={item} href="#" className="text-white hover:underline">
                {item}
              </a>
            ))}
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest">
            © 2026 CricketLive · Built with passion
          </p>
        </div>
      </div>
    </footer>
  );
}

function WelcomePopup() {
  const { showWelcomePopup, setShowWelcomePopup, userData, isAdmin } = useStreaming();

  if (!showWelcomePopup || !userData || isAdmin) return null;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={() => setShowWelcomePopup(false)}
      />
      <div className="relative w-full max-w-md hud-glass rounded-sm p-8 text-center border-l-4 border-l-[#00f2ff] animate-in fade-in zoom-in duration-300">
        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#00f2ff]/10 to-transparent" />
        <div className="w-20 h-20 bg-gradient-to-br from-[#00f2ff]/20 to-transparent border border-[#00f2ff]/30 rounded-full flex items-center justify-center mb-6 mx-auto shadow-[0_0_30px_rgba(0,242,255,0.2)]">
          <span className="text-4xl">🎁</span>
        </div>
        <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-4">
          Welcome Bonus!
        </h2>
        <p className="text-[#e5e5e5] opacity-70 font-bold uppercase tracking-widest text-xs mb-8 leading-relaxed">
          Congratulations <span className="text-[#00f2ff]">{userData.name}</span>!<br/>
          We've credited <span className="text-white text-lg">₹1,000</span> to your wallet as a welcome gift.
        </p>
        <button
          onClick={() => setShowWelcomePopup(false)}
          className="w-full py-4 bg-white text-black font-black uppercase tracking-[0.2em] text-sm hover:bg-[#00f2ff] transition-all active:scale-95"
        >
          Start Streaming
        </button>
      </div>
    </div>
  );
}

function AppLayout() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/auth';

  return (
    <div className="min-h-screen bg-[#141414]">
      {!isAuthPage && <Navbar />}
      <Notification />
      <WelcomePopup />
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/" element={<HomePage />} />
        <Route 
          path="/watch/:id" 
          element={
            <ProtectedRoute>
              <VideoPlayerPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/season-pass" 
          element={
            <ProtectedRoute>
              <SeasonPassPage />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isAuthPage && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StreamingProvider>
        <AppLayout />
      </StreamingProvider>
    </BrowserRouter>
  );
}
