import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStreaming } from '../context/StreamingContext';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const { login } = useStreaming();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd handle registration differently
    const success = login(email, password);
    if (success) {
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center bg-black overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1540747913346-19e3adca174f?q=80&w=2000&auto=format&fit=crop" 
          alt="Cricket Background"
          className="w-full h-full object-cover opacity-50 grayscale"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Auth Card */}
      <div className="relative z-10 w-full max-w-[450px] bg-black/75 p-12 md:p-16 rounded-md shadow-2xl">
        <h1 className="text-white text-3xl font-bold mb-8 italic tracking-tighter uppercase">
          {isLogin ? 'Sign In' : 'Sign Up'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-12 px-5 bg-[#333] text-white rounded outline-none focus:bg-[#454545] transition-colors"
              required
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-12 px-5 bg-[#333] text-white rounded outline-none focus:bg-[#454545] transition-colors"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-12 px-5 bg-[#333] text-white rounded outline-none focus:bg-[#454545] transition-colors"
            required
          />

          <button
            type="submit"
            className="w-full h-12 bg-[#e50914] text-white font-bold rounded mt-6 hover:bg-[#ff0a16] transition-colors"
          >
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-12 flex items-center justify-between text-[#b3b3b3] text-sm">
          <div className="flex items-center gap-1">
            <input type="checkbox" id="remember" className="accent-[#e50914]" />
            <label htmlFor="remember">Remember me</label>
          </div>
          <a href="#" className="hover:underline">Need help?</a>
        </div>

        <div className="mt-12 text-[#737373]">
          {isLogin ? (
            <p>
              New to Cricket Live?{' '}
              <button 
                onClick={() => setIsLogin(false)}
                className="text-white hover:underline"
              >
                Sign up now.
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button 
                onClick={() => setIsLogin(true)}
                className="text-white hover:underline"
              >
                Sign in now.
              </button>
            </p>
          )}
        </div>
        
        <p className="mt-4 text-xs text-[#737373]">
          This page is protected by Google reCAPTCHA to ensure you're not a bot.{' '}
          <a href="#" className="text-[#0071eb] hover:underline">Learn more.</a>
        </p>
      </div>
    </div>
  );
}
