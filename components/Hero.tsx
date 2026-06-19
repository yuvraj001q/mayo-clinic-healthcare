'use client';

import { ArrowRight, Shield, Clock, Award } from 'lucide-react';

interface HeroProps {
  onAccess: () => void;
}

export default function Hero({ onAccess }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.07]"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551190822-a9ce113ac100?w=1920&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/95 to-white" />
      </div>

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 md:px-6 pt-32 pb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/5 border border-primary/10 rounded-full mb-6 animate-[fadeIn_0.6s_ease_both]">
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-semibold tracking-wide text-primary">Trusted Since 1889</span>
          </div>

          <h1 className="font-heading text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[1.1] tracking-tight text-gray-900 mb-6 animate-[fadeIn_0.6s_ease_0.1s_both]">
            World-Class Care,<br />
            <span className="text-primary">Focused on You.</span>
          </h1>

          <p className="text-base md:text-lg text-gray-500 max-w-xl leading-relaxed mb-8 animate-[fadeIn_0.6s_ease_0.2s_both]">
            The needs of the patient come first. Access your health records, schedule appointments, and connect with leading physicians — all in one secure portal.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 animate-[fadeIn_0.6s_ease_0.3s_both]">
            <button onClick={onAccess} className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary-hover transition-all hover:-translate-y-0.5 hover:shadow-lg">
              Access Patient Portal
              <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={onAccess} className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-gray-200 text-gray-700 rounded-lg font-semibold text-sm hover:border-gray-300 hover:bg-gray-50 transition-all">
              Schedule Appointment
            </button>
          </div>

          <div className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-gray-100 animate-[fadeIn_0.6s_ease_0.4s_both]">
            {[
              { icon: Award, label: '#1 Hospital', desc: 'Best Practices 2026' },
              { icon: Shield, label: 'HIPAA Compliant', desc: 'Enterprise Security' },
              { icon: Clock, label: '24/7 Access', desc: 'Patient Portal' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-gray-500" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{item.label}</div>
                  <div className="text-xs text-gray-400">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
