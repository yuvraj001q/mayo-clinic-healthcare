'use client';

import { useApp } from '@/context/AppContext';
import { Menu, X, LogOut, User, Stethoscope } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onLogin: () => void;
}

export default function Navbar({ onLogin }: NavbarProps) {
  const { isAuthenticated, currentUser, role, logout } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b border-black/8">
      <div className="w-full max-w-[1200px] mx-auto px-4 md:px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-heading text-base font-bold text-gray-900 tracking-tight">Mayo Clinic</span>
            <span className="hidden sm:inline text-xs text-gray-400 ml-2 font-medium">Healthcare Platform</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          {isAuthenticated && currentUser && (
            <>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold text-white ${role === 'doctor' ? 'bg-primary' : 'bg-gray-700'}`}>
                  {role === 'doctor' ? <Stethoscope className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-medium text-gray-900">{currentUser.name}</div>
                  <div className="text-[0.65rem] text-gray-400 capitalize">{role}</div>
                </div>
              </div>
              <button onClick={logout} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors">
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </>
          )}
          {!isAuthenticated && (
            <button onClick={onLogin} className="px-5 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover transition-colors">
              Sign In
            </button>
          )}
        </div>

        <button className="md:hidden w-10 h-10 flex items-center justify-center" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bg-white border-b border-black/8 shadow-lg z-40 p-4 space-y-2">
          {isAuthenticated && currentUser && (
            <>
              <div className="px-4 py-2 text-sm text-gray-600">
                <div className="font-medium text-gray-900">{currentUser.name}</div>
                <div className="text-xs text-gray-400 capitalize">{role}</div>
              </div>
              <button onClick={() => { logout(); setMenuOpen(false); }} className="block w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                Sign Out
              </button>
            </>
          )}
          {!isAuthenticated && (
            <button onClick={() => { onLogin(); setMenuOpen(false); }} className="block w-full text-left px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5 rounded-lg transition-colors">
              Sign In
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
