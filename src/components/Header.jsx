import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, LogOut, User, BarChart3 } from 'lucide-react';

export default function Header() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isClient = user?.role === 'client';
  const isFreelancer = user?.role === 'freelancer';

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <BarChart3 className="text-indigo-600" size={28} />
            <h1 className="text-2xl font-bold text-indigo-600">Workzen</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => navigate('/marketplace')} className="text-gray-700 hover:text-indigo-600 transition font-medium">Marketplace</button>
            {isClient && (
              <>
                <button onClick={() => navigate('/client/dashboard')} className="text-gray-700 hover:text-indigo-600 transition">Dashboard</button>
                <button onClick={() => navigate('/client/post-project')} className="text-gray-700 hover:text-indigo-600 transition">Post Project</button>
                <button onClick={() => navigate('/client/payments')} className="text-gray-700 hover:text-indigo-600 transition">Payments</button>
              </>
            )}
            {isFreelancer && (
              <>
                <button onClick={() => navigate('/freelancer/dashboard')} className="text-gray-700 hover:text-indigo-600 transition">Dashboard</button>
                <button onClick={() => navigate('/freelancer/profile')} className="text-gray-700 hover:text-indigo-600 transition">Profile</button>
                <button onClick={() => navigate('/freelancer/invoices')} className="text-gray-700 hover:text-indigo-600 transition">Invoices</button>
              </>
            )}
            {user?.role === 'admin' && (
              <>
                <button onClick={() => navigate('/admin/dashboard')} className="text-gray-700 hover:text-indigo-600 transition">Admin Panel</button>
              </>
            )}
          </nav>

          {/* User Menu */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-3 px-4 py-2 bg-gray-100 rounded-lg">
              <img src={user?.avatar} alt={user?.name} className="w-8 h-8 rounded-full" />
              <span className="text-sm font-medium text-gray-700">{user?.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg flex items-center gap-2 transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-700"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            <button onClick={() => { navigate('/marketplace'); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 font-medium">Marketplace</button>
            {isClient && (
              <>
                <button onClick={() => { navigate('/client/dashboard'); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Dashboard</button>
                <button onClick={() => { navigate('/client/post-project'); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Post Project</button>
                <button onClick={() => { navigate('/client/payments'); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Payments</button>
              </>
            )}
            {isFreelancer && (
              <>
                <button onClick={() => { navigate('/freelancer/dashboard'); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Dashboard</button>
                <button onClick={() => { navigate('/freelancer/profile'); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Profile</button>
                <button onClick={() => { navigate('/freelancer/invoices'); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Invoices</button>
              </>
            )}
            {user?.role === 'admin' && (
              <>
                <button onClick={() => { navigate('/admin/dashboard'); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Admin Panel</button>
              </>
            )}
            <button
              onClick={() => { handleLogout(); setMenuOpen(false); }}
              className="block w-full text-left px-4 py-2 text-red-700 hover:bg-red-50"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
