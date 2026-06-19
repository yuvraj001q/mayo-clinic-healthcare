'use client';

import { useApp } from '@/context/AppContext';
import { X } from 'lucide-react';
import { Appointment } from '@/types';

interface AppointmentsTableProps {
  appointments: Appointment[];
}

export default function AppointmentsTable({ appointments }: AppointmentsTableProps) {
  const { cancelAppointment } = useApp();

  const statusColor = (status: string) => {
    switch (status) {
      case 'Scheduled': return 'bg-primary/10 text-primary';
      case 'Completed': return 'bg-success/10 text-success';
      case 'Cancelled': return 'bg-red-50 text-red-500';
      default: return 'bg-gray-100 text-gray-500';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-black/5">
            <th className="text-left text-[0.65rem] font-bold text-gray-400 uppercase tracking-wider px-5 py-3">Doctor</th>
            <th className="text-left text-[0.65rem] font-bold text-gray-400 uppercase tracking-wider px-5 py-3 hidden sm:table-cell">Department</th>
            <th className="text-left text-[0.65rem] font-bold text-gray-400 uppercase tracking-wider px-5 py-3 hidden md:table-cell">Date</th>
            <th className="text-left text-[0.65rem] font-bold text-gray-400 uppercase tracking-wider px-5 py-3">Time</th>
            <th className="text-left text-[0.65rem] font-bold text-gray-400 uppercase tracking-wider px-5 py-3">Status</th>
            <th className="text-right text-[0.65rem] font-bold text-gray-400 uppercase tracking-wider px-5 py-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map(apt => (
            <tr key={apt.id} className="border-b border-black/5 last:border-0 hover:bg-gray-50/50 transition-colors">
              <td className="px-5 py-3.5">
                <div className="text-sm font-medium text-gray-900">{apt.doctorName}</div>
                <div className="text-xs text-gray-400 sm:hidden">{apt.department}</div>
              </td>
              <td className="px-5 py-3.5 hidden sm:table-cell">
                <span className="text-sm text-gray-600">{apt.department}</span>
              </td>
              <td className="px-5 py-3.5 hidden md:table-cell">
                <span className="text-sm text-gray-600">
                  {new Date(apt.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </td>
              <td className="px-5 py-3.5">
                <span className="text-sm text-gray-600">{apt.time}</span>
              </td>
              <td className="px-5 py-3.5">
                <span className={`inline-block px-2.5 py-1 rounded-full text-[0.65rem] font-semibold ${statusColor(apt.status)}`}>
                  {apt.status}
                </span>
              </td>
              <td className="px-5 py-3.5 text-right">
                {apt.status === 'Scheduled' && (
                  <button onClick={() => cancelAppointment(apt.id)} className="inline-flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-medium transition-colors">
                    <X className="w-3 h-3" />
                    Cancel
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
