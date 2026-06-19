'use client';

import { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { X, Check, Calendar, Clock, Stethoscope, ChevronLeft, ChevronRight } from 'lucide-react';
import { DEPARTMENTS, MOCK_DOCTORS } from '@/types';

interface AppointmentBookingProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AppointmentBooking({ isOpen, onClose }: AppointmentBookingProps) {
  const { bookAppointment, getAvailableSlots } = useApp();
  const [department, setDepartment] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState(1);

  const filteredDoctors = useMemo(() =>
    department ? MOCK_DOCTORS.filter(d => d.department === department) : MOCK_DOCTORS,
    [department]
  );

  const availableSlots = useMemo(() =>
    doctorId && date ? getAvailableSlots(doctorId, date) : [],
    [doctorId, date, getAvailableSlots]
  );

  const today = new Date().toISOString().split('T')[0];

  const reset = () => {
    setDepartment('');
    setDoctorId('');
    setDate('');
    setTime('');
    setStep(1);
    setSuccess(false);
    setLoading(false);
  };

  const handleClose = () => { reset(); onClose(); };

  const handleBook = async () => {
    if (!doctorId || !date || !time || !department) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    const ok = bookAppointment(doctorId, date, time, department);
    setLoading(false);
    if (ok) {
      setSuccess(true);
      setTimeout(() => handleClose(), 1500);
    }
  };

  const canProceed = () => {
    if (step === 1) return !!department;
    if (step === 2) return !!doctorId;
    if (step === 3) return !!date;
    if (step === 4) return !!time;
    return false;
  };

  const doctor = MOCK_DOCTORS.find(d => d.id === doctorId);

  return (
    <div className={`fixed inset-0 z-[2000] flex items-center justify-center p-4 transition-all duration-200 ${isOpen ? 'bg-black/40 backdrop-blur-sm opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={handleClose}>
      <div className={`bg-white rounded-xl w-full max-w-[520px] max-h-[90vh] overflow-y-auto relative transition-all duration-200 shadow-2xl ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`} onClick={e => e.stopPropagation()}>
        <button onClick={handleClose} className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors text-gray-400 z-10" aria-label="Close">
          <X className="w-4 h-4" />
        </button>

        {success ? (
          <div className="p-10 text-center">
            <div className="w-14 h-14 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-7 h-7 text-success" />
            </div>
            <h2 className="font-heading text-xl font-bold text-gray-900 mb-1">Appointment Booked</h2>
            <p className="text-sm text-gray-500">You will receive a confirmation shortly.</p>
          </div>
        ) : (
          <>
            <div className="p-6 pb-4 border-b border-gray-100">
              <h2 className="font-heading text-lg font-bold text-gray-900 mb-3">Book Appointment</h2>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map(s => (
                  <div key={s} className={`flex-1 h-1 rounded-full transition-colors ${step >= s ? 'bg-primary' : 'bg-gray-100'}`} />
                ))}
              </div>
              <div className="flex justify-between mt-2">
                {['Department', 'Doctor', 'Date', 'Time'].map((label, i) => (
                  <span key={label} className={`text-[0.65rem] font-medium ${step > i ? 'text-primary' : 'text-gray-300'}`}>{label}</span>
                ))}
              </div>
            </div>

            <div className="p-6">
              {step === 1 && (
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-4">Select Department</h3>
                  <div className="space-y-2">
                    {DEPARTMENTS.map(d => (
                      <button key={d} onClick={() => { setDepartment(d); setDoctorId(''); }} className={`w-full p-4 rounded-lg border text-left transition-all ${department === d ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'}`}>
                        <div className="flex items-center gap-3">
                          <Stethoscope className={`w-5 h-5 ${department === d ? 'text-primary' : 'text-gray-400'}`} />
                          <span className="text-sm font-semibold text-gray-900">{d}</span>
                          {department === d && <Check className="w-4 h-4 text-primary ml-auto" />}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-4">Select Doctor</h3>
                  <div className="space-y-2">
                    {filteredDoctors.map(d => (
                      <button key={d.id} onClick={() => { setDoctorId(d.id); setDate(''); setTime(''); }} className={`w-full p-4 rounded-lg border text-left transition-all ${doctorId === d.id ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'}`}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-sm font-bold text-primary">{d.name.split(' ').slice(1).map(n => n[0]).join('')}</div>
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-gray-900">{d.name}</div>
                            <div className="text-xs text-gray-400">{d.department}</div>
                          </div>
                          {doctorId === d.id && <Check className="w-4 h-4 text-primary" />}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-4">Select Date</h3>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    <input type="date" min={today} value={date} onChange={e => { setDate(e.target.value); setTime(''); }} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-primary transition-all" />
                  </div>
                  {date && (
                    <p className="mt-3 text-xs text-gray-400">
                      {new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                  )}
                </div>
              )}

              {step === 4 && (
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-4">Select Time</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {availableSlots.map(slot => (
                      <button key={slot.time} disabled={!slot.available} onClick={() => setTime(slot.time)} className={`p-3 rounded-lg border text-sm font-medium transition-all ${!slot.available ? 'border-gray-100 text-gray-200 bg-gray-50 cursor-not-allowed' : time === slot.time ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 text-gray-700 hover:border-gray-300'}`}>
                        <Clock className="w-3.5 h-3.5 mx-auto mb-1" />
                        {slot.time}
                        {!slot.available && <div className="text-[0.6rem] text-gray-300 mt-0.5">Booked</div>}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 pt-0 flex gap-3">
              {step > 1 && (
                <button onClick={() => setStep(s => s - 1)} className="flex-1 py-3 border border-gray-200 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors">
                  Back
                </button>
              )}
              {step < 4 ? (
                <button onClick={() => setStep(s => s + 1)} disabled={!canProceed()} className="flex-1 py-3 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                  Continue
                </button>
              ) : (
                <button onClick={handleBook} disabled={!canProceed() || loading} className="flex-1 py-3 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-hover transition-colors disabled:opacity-40 flex items-center justify-center gap-2">
                  {loading ? <span className="spinner" /> : 'Confirm Booking'}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
