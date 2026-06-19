'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Legacy from '@/components/Legacy';
import Footer from '@/components/Footer';
import AuthModal from '@/components/AuthModal';
import PatientDashboard from '@/components/PatientDashboard';
import DoctorDashboard from '@/components/DoctorDashboard';

export default function Home() {
  const { isAuthenticated, role } = useApp();
  const [showAuth, setShowAuth] = useState(false);

  return (
    <main className="min-h-screen bg-white">
      <Navbar onLogin={() => setShowAuth(true)} />
      {isAuthenticated && role === 'patient' && <PatientDashboard />}
      {isAuthenticated && role === 'doctor' && <DoctorDashboard />}
      {!isAuthenticated && (
        <>
          <Hero onAccess={() => setShowAuth(true)} />
          <Legacy />
        </>
      )}
      <Footer />
      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </main>
  );
}
