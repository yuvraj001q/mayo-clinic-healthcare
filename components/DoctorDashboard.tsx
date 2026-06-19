'use client';

import { useApp } from '@/context/AppContext';
import { Calendar, Clock, Users, Activity, Stethoscope } from 'lucide-react';
import AppointmentsTable from './AppointmentsTable';
import { MOCK_DOCTORS } from '@/types';

export default function DoctorDashboard() {
  const { currentUser, getDoctorAppointments } = useApp();

  const myAppointments = currentUser ? getDoctorAppointments(currentUser.id) : [];
  const today = new Date().toISOString().split('T')[0];
  const todayAppts = myAppointments.filter(a => a.date === today && a.status === 'Scheduled');
  const upcomingAppts = myAppointments.filter(a => a.date > today && a.status === 'Scheduled');
  const completedAppts = myAppointments.filter(a => a.status === 'Completed');
  const totalScheduled = myAppointments.filter(a => a.status === 'Scheduled');

  const stats = [
    { icon: Calendar, label: "Today's Appointments", value: todayAppts.length, color: 'text-primary', bg: 'bg-primary/5' },
    { icon: Clock, label: 'Upcoming', value: upcomingAppts.length, color: 'text-amber-600', bg: 'bg-amber-50' },
    { icon: Users, label: 'Patients Seen', value: completedAppts.length, color: 'text-success', bg: 'bg-success/5' },
    { icon: Activity, label: 'Total Scheduled', value: totalScheduled.length, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const myInfo = currentUser ? MOCK_DOCTORS.find(d => d.id === currentUser.id) : null;

  return (
    <div className="pt-16 min-h-screen bg-[#F3F4F6]">
      <div className="w-full max-w-[1200px] mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Stethoscope className="w-5 h-5 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Physician Portal</span>
          </div>
          <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-gray-900 mb-1">
            Welcome, {currentUser?.name}
          </h1>
          <p className="text-sm text-gray-500">
            {myInfo?.department} Department
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(stat => (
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

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-black/5 overflow-hidden">
              <div className="p-5 border-b border-black/5">
                <h2 className="font-heading text-lg font-bold text-gray-900">
                  {todayAppts.length > 0 ? "Today's Schedule" : 'No Appointments Today'}
                </h2>
              </div>
              {todayAppts.length === 0 ? (
                <div className="p-10 text-center">
                  <Calendar className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                  <p className="text-sm text-gray-400">No appointments scheduled for today</p>
                </div>
              ) : (
                <AppointmentsTable appointments={todayAppts} />
              )}
            </div>

            {upcomingAppts.length > 0 && (
              <div className="bg-white rounded-xl border border-black/5 overflow-hidden mt-6">
                <div className="p-5 border-b border-black/5">
                  <h2 className="font-heading text-lg font-bold text-gray-900">Upcoming Appointments</h2>
                </div>
                <AppointmentsTable appointments={upcomingAppts} />
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-black/5 p-5">
              <h3 className="font-heading text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">Patient Queue</h3>
              {todayAppts.length === 0 ? (
                <p className="text-xs text-gray-400">No patients in queue today</p>
              ) : (
                <div className="space-y-2">
                  {todayAppts.map((apt, i) => (
                    <div key={apt.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-xs font-bold text-primary">
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900 truncate">{apt.patientName}</div>
                        <div className="text-xs text-gray-400">{apt.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl border border-black/5 p-5">
              <h3 className="font-heading text-sm font-bold text-gray-900 uppercase tracking-wide mb-3">Department Info</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-400">Department</span><span className="font-medium text-gray-900">{myInfo?.department}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Doctor ID</span><span className="font-medium text-gray-900">{currentUser?.id}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Role</span><span className="font-medium text-gray-900">Physician</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
