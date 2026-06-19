'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { X, Mail, Lock, User, Stethoscope, Check } from 'lucide-react';
import { Role } from '@/types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { login } = useApp();
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const reset = () => {
    setSelectedRole(null);
    setEmail('');
    setPassword('');
    setError('');
    setLoading(false);
    setSuccess(false);
  };

  const handleClose = () => { reset(); onClose(); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const ok = login(email, password, selectedRole);
    setLoading(false);
    if (ok) {
      setSuccess(true);
      setTimeout(() => handleClose(), 1000);
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  const quickLogin = async (role: Role) => {
    setSelectedRole(role);
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const defaultEmail = role === 'doctor' ? 'sarah.johnson@mayo.edu' : 'john.smith@email.com';
    login(defaultEmail, 'mock', role);
    setLoading(false);
    setSuccess(true);
    setTimeout(() => handleClose(), 1000);
  };

  return (
    <div className={`fixed inset-0 z-[2000] flex items-center justify-center p-4 transition-all duration-200 ${isOpen ? 'bg-black/40 backdrop-blur-sm opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={handleClose}>
      <div className={`bg-white rounded-xl w-full max-w-[440px] relative transition-all duration-200 shadow-2xl ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`} onClick={e => e.stopPropagation()}>
        <button onClick={handleClose} className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors text-gray-400 z-10" aria-label="Close">
          <X className="w-4 h-4" />
        </button>

        {success ? (
          <div className="p-10 text-center">
            <div className="w-14 h-14 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-7 h-7 text-success" />
            </div>
            <h2 className="font-heading text-xl font-bold text-gray-900 mb-1">Welcome Back</h2>
            <p className="text-sm text-gray-500">Signing you in...</p>
          </div>
        ) : !selectedRole ? (
          <div className="p-8">
            <h2 className="font-heading text-xl font-bold text-gray-900 mb-1 text-center">Sign In</h2>
            <p className="text-sm text-gray-500 text-center mb-6">Select your role to continue</p>
            <div className="space-y-3">
              <button onClick={() => quickLogin('patient')} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl text-left hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 group-hover:bg-primary/10 rounded-lg flex items-center justify-center transition-colors">
                    <User className="w-5 h-5 text-gray-500 group-hover:text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Patient</div>
                    <div className="text-xs text-gray-400">Access records, book appointments</div>
                  </div>
                </div>
              </button>
              <button onClick={() => quickLogin('doctor')} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl text-left hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 group-hover:bg-primary/10 rounded-lg flex items-center justify-center transition-colors">
                    <Stethoscope className="w-5 h-5 text-gray-500 group-hover:text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Doctor</div>
                    <div className="text-xs text-gray-400">Manage patients, view schedule</div>
                  </div>
                </div>
              </button>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100">
              <button onClick={() => setSelectedRole('patient')} className="text-xs text-primary hover:underline">Or sign in with email →</button>
            </div>
          </div>
        ) : (
          <div className="p-8">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-primary uppercase tracking-wide capitalize">{selectedRole}</span>
            </div>
            <h2 className="font-heading text-xl font-bold text-gray-900 mb-5">Enter Your Credentials</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all" placeholder={selectedRole === 'doctor' ? 'sarah.johnson@mayo.edu' : 'john.smith@email.com'} />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all" placeholder="Any password works" />
                </div>
              </div>
              {error && <p className="text-red-500 text-xs mb-4">{error}</p>}
              <button type="submit" disabled={loading} className="w-full py-3 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary-hover transition-all disabled:opacity-60 flex items-center justify-center gap-2">
                {loading ? <span className="spinner" /> : 'Sign In'}
              </button>
            </form>
            <button onClick={() => setSelectedRole(null)} className="mt-4 text-xs text-gray-400 hover:text-gray-600 transition-colors">
              ← Back to role selection
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
