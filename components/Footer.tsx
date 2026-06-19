'use client';

import { Stethoscope } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="w-full max-w-[1200px] mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-white/10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading text-base font-bold">Mayo Clinic</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              The needs of the patient come first. World-class healthcare since 1889.
            </p>
          </div>

          {[
            { title: 'Patients', links: ['Patient Portal', 'Medical Records', 'Billing', 'Insurance'] },
            { title: 'Services', links: ['Appointments', 'Departments', 'Centers', 'Research'] },
            { title: 'Contact', links: ['Rochester: (507) 284-2511', 'Jacksonville: (904) 953-0853', 'Scottsdale: (480) 301-8000', 'mayoclinic.org'] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} Mayo Foundation for Medical Education and Research. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Accessibility'].map(s => (
              <a key={s} href="#" className="text-xs text-gray-500 hover:text-white transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
