'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Calendar, Clock, Heart, Activity, Stethoscope, Plus } from 'lucide-react';
import AppointmentBooking from './AppointmentBooking';
import AppointmentsTable from './AppointmentsTable';

export default function PatientDashboard() {
  const { currentUser, getPatientAppointments } = useApp();
  const [showBooking, setShowBooking] = useState(false);

  const appointments = currentUser ? getPatientAppointments(currentUser.id) : [];
  const upcoming = appointments.filter(a => a.status === 'Scheduled');
  const completed = appointments.filter(a => a.status === 'Completed');

  return (
    <div className="pt-16 min-h-screen bg-[#F3F4F6]">
      <div className="w-full max-w-[1200px] mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-8">
          <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-gray-900 mb-1">
            Welcome back, {currentUser?.name?.split(' ')[0]}
          </h1>
          <p className="text-sm text-gray-500">Manage your appointments and health information</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Calendar, label: 'Upcoming', value: upcoming.length.toString(), color: 'text-primary', bg: 'bg-primary/5' },
            { icon: CheckIcon, label: 'Completed', value: completed.length.toString(), color: 'text-success', bg: 'bg-success/5' },
            { icon: Heart, label: 'Departments', value: '3', color: 'text-red-500', bg: 'bg-red-50' },
            { icon: Activity, label: 'Total Visits', value: appointments.length.toString(), color: 'text-amber-600', bg: 'bg-amber-50' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl p-5 border border-black/5">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <div className="text-2xl font-heading font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-black/5 overflow-hidden">
              <div className="p-5 border-b border-black/5 flex items-center justify-between">
                <h2 className="font-heading text-lg font-bold text-gray-900">Upcoming Appointments</h2>
                <button onClick={() => setShowBooking(true)} className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover transition-colors">
                  <Plus className="w-4 h-4" />
                  Book New
                </button>
              </div>
              {upcoming.length === 0 ? (
                <div className="p-10 text-center">
                  <Calendar className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                  <p className="text-sm text-gray-400">No upcoming appointments</p>
                  <button onClick={() => setShowBooking(true)} className="mt-3 text-sm text-primary font-semibold hover:underline">Book your first appointment</button>
                </div>
              ) : (
                <AppointmentsTable appointments={upcoming} />
              )}
            </div>
          </div>

          <div>
            <div className="bg-white rounded-xl border border-black/5 p-5">
              <h3 className="font-heading text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">Medical Departments</h3>
              <div className="space-y-3">
                {[
                  { name: 'Cardiology', icon: Heart, desc: 'Heart and vascular care', color: 'text-red-500', bg: 'bg-red-50' },
                  { name: 'Neurology', icon: Activity, desc: 'Brain and nervous system', color: 'text-purple-500', bg: 'bg-purple-50' },
                  { name: 'Internal Medicine', icon: Stethoscope, desc: 'General health and wellness', color: 'text-primary', bg: 'bg-primary/5' },
                ].map(dept => (
                  <div key={dept.name} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-9 h-9 ${dept.bg} rounded-lg flex items-center justify-center`}>
                      <dept.icon className={`w-4 h-4 ${dept.color}`} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{dept.name}</div>
                      <div className="text-xs text-gray-400">{dept.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-black/5 p-5 mt-4">
              <h3 className="font-heading text-sm font-bold text-gray-900 uppercase tracking-wide mb-3">Patient Info</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-400">Name</span><span className="font-medium text-gray-900">{currentUser?.name}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Email</span><span className="font-medium text-gray-900">{currentUser?.email}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Patient ID</span><span className="font-medium text-gray-900">{currentUser?.id}</span></div>
              </div>
            </div>
          </div>
        </div>

        {completed.length > 0 && (
          <div className="bg-white rounded-xl border border-black/5 overflow-hidden">
            <div className="p-5 border-b border-black/5">
              <h2 className="font-heading text-lg font-bold text-gray-900">Past Appointments</h2>
            </div>
            <AppointmentsTable appointments={completed} />
          </div>
        )}
      </div>

      <AppointmentBooking isOpen={showBooking} onClose={() => setShowBooking(false)} />
    </div>
  );
}

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
