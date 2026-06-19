'use client';

import { MapPin, Globe, Users, Calendar } from 'lucide-react';

const stats = [
  { year: '1884', label: 'Founded', value: 'Dr. William Worrall Mayo', desc: 'Rochester, Minnesota' },
  { year: '1889', label: 'Mayo Foundation', value: 'Integrated Practice', desc: 'Multi-Specialty Model' },
  { year: '1986', label: 'National Recognition', value: 'Presidential Medal', desc: 'For Excellence in Medicine' },
  { year: '2026', label: 'Global Reach', value: '1.3M+ Patients', desc: '138 Countries Served' },
];

const campuses = [
  { city: 'Rochester', state: 'Minnesota', desc: 'Original campus, flagship facility' },
  { city: 'Jacksonville', state: 'Florida', desc: 'Opened 1986, comprehensive care' },
  { city: 'Scottsdale', state: 'Arizona', desc: 'Opened 1987, desert campus' },
];

export default function Legacy() {
  return (
    <section className="py-20 md:py-28 bg-[#F3F4F6]" id="legacy">
      <div className="w-full max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-3">Our Legacy</span>
          <h2 className="font-heading text-[clamp(1.75rem,4vw,3rem)] font-extrabold text-gray-900 leading-tight tracking-tight mb-4">
            A Tradition of Healing
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-sm md:text-base">
            For over 130 years, Mayo Clinic has been at the forefront of medical innovation, driven by a singular mission: the needs of the patient come first.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
          {stats.map(s => (
            <div key={s.year} className="bg-white rounded-xl p-6 border border-black/5 hover:shadow-md transition-shadow">
              <div className="text-xs font-bold text-primary mb-3 tracking-wider">{s.year}</div>
              <div className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-1">{s.label}</div>
              <div className="text-lg font-heading font-bold text-gray-900 mb-1">{s.value}</div>
              <div className="text-xs text-gray-400">{s.desc}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-black/5 p-8 md:p-10">
          <div className="flex items-center gap-2 mb-6">
            <MapPin className="w-5 h-5 text-primary" />
            <h3 className="font-heading text-xl font-bold text-gray-900">Main Campuses</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {campuses.map(c => (
              <div key={c.city} className="p-5 bg-[#F3F4F6] rounded-xl border border-black/5">
                <div className="flex items-center gap-2 mb-2">
                  <Globe className="w-4 h-4 text-gray-400" />
                  <span className="text-sm font-bold text-gray-900">{c.city}</span>
                </div>
                <div className="text-xs text-gray-400 mb-1">{c.state}</div>
                <div className="text-xs text-gray-500">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
