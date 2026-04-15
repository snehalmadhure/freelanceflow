import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ArrowRight } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const { login, user, isDemo } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Redirect after successful login based on role
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') navigate('/admin/dashboard');
      else if (user.role === 'client') navigate('/client/dashboard');
      else if (user.role === 'freelancer') navigate('/freelancer/dashboard');
      else navigate('/');
    }
  }, [user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please enter email and password'); return; }

    setIsLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemo = (role) => {
    const map = {
      admin: { email: 'admin@workzen.com', password: 'admin123' },
      client: { email: 'client@workzen.com', password: 'client123' },
      freelancer: { email: 'freelancer@workzen.com', password: 'free123' },
    };
    setEmail(map[role].email);
    setPassword(map[role].password);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-600 mb-2">Workzen</h1>
          <p className="text-gray-600">Freelance Work & Payment Tracking System</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Sign In</h2>

          {/* Demo Mode Banner */}
          {isDemo && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-5">
              <p className="text-amber-800 font-semibold text-sm mb-2">🧪 Demo Mode (No Supabase Connected)</p>
              <div className="flex flex-wrap gap-2">
                {['admin', 'client', 'freelancer'].map(role => (
                  <button
                    key={role}
                    onClick={() => fillDemo(role)}
                    className="text-xs bg-amber-100 hover:bg-amber-200 text-amber-900 px-3 py-1 rounded-full font-medium transition capitalize"
                  >
                    Login as {role}
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-3.5 text-indigo-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  disabled={isLoading}
                  className="w-full pl-10 pr-4 py-2.5 border-2 border-blue-100 rounded-lg bg-blue-50 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-3.5 text-indigo-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  disabled={isLoading}
                  className="w-full pl-10 pr-4 py-2.5 border-2 border-blue-100 rounded-lg bg-blue-50 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:opacity-50"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
              {!isLoading && <ArrowRight size={18} />}
            </button>
          </form>

          {/* Demo creds info */}
          {isDemo && (
            <div className="mt-5 p-4 bg-gray-50 rounded-lg text-xs text-gray-600 space-y-1">
              <p className="font-semibold text-gray-700">Quick Login Credentials:</p>
              <p>🔑 Admin: <strong>admin@workzen.com</strong> / <strong>admin123</strong></p>
              <p>💼 Client: <strong>client@workzen.com</strong> / <strong>client123</strong></p>
              <p>🧑‍💻 Freelancer: <strong>freelancer@workzen.com</strong> / <strong>free123</strong></p>
            </div>
          )}

          <button
            onClick={() => navigate('/')}
            className="w-full mt-4 text-indigo-600 hover:text-indigo-700 font-medium text-sm"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
