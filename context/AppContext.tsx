'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  User, Role, Appointment, TimeSlot,
  MOCK_DOCTORS, MOCK_PATIENTS, MOCK_APPOINTMENTS, ALL_TIME_SLOTS,
} from '@/types';

interface AppState {
  currentUser: User | null;
  isAuthenticated: boolean;
  role: Role | null;
  appointments: Appointment[];
  users: User[];
  login: (email: string, password: string, role: Role) => boolean;
  logout: () => void;
  bookAppointment: (doctorId: string, date: string, time: string, department: string) => boolean;
  cancelAppointment: (appointmentId: string) => void;
  getAvailableSlots: (doctorId: string, date: string) => TimeSlot[];
  getDoctorAppointments: (doctorId: string) => Appointment[];
  getPatientAppointments: (patientId: string) => Appointment[];
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('mayo_user');
      const savedAppts = localStorage.getItem('mayo_appointments');
      if (savedUser) {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
        setIsAuthenticated(true);
      }
      if (savedAppts) {
        setAppointments(JSON.parse(savedAppts));
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (currentUser) localStorage.setItem('mayo_user', JSON.stringify(currentUser));
    else localStorage.removeItem('mayo_user');
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('mayo_appointments', JSON.stringify(appointments));
  }, [appointments]);

  const login = useCallback((email: string, _password: string, role: Role): boolean => {
    const allUsers = [...MOCK_DOCTORS, ...MOCK_PATIENTS];
    let user = allUsers.find(u => u.email === email && u.role === role);
    if (!user) {
      user = {
        id: role === 'doctor' ? `doc-${Date.now()}` : `pat-${Date.now()}`,
        name: email.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        email,
        role,
        ...(role === 'doctor' ? { department: 'Internal Medicine' } : {}),
      };
    }
    setCurrentUser(user);
    setIsAuthenticated(true);
    return true;
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('mayo_user');
  }, []);

  const getAvailableSlots = useCallback((doctorId: string, date: string): TimeSlot[] => {
    const booked = appointments.filter(
      a => a.doctorId === doctorId && a.date === date && a.status === 'Scheduled'
    ).map(a => a.time);
    return ALL_TIME_SLOTS.map(time => ({
      time,
      available: !booked.includes(time),
    }));
  }, [appointments]);

  const bookAppointment = useCallback((doctorId: string, date: string, time: string, department: string): boolean => {
    if (!currentUser) return false;
    const doctor = MOCK_DOCTORS.find(d => d.id === doctorId);
    if (!doctor) return false;
    const slots = getAvailableSlots(doctorId, date);
    const slot = slots.find(s => s.time === time);
    if (!slot || !slot.available) return false;
    const newAppt: Appointment = {
      id: `apt-${Date.now()}`,
      date,
      time,
      doctorId,
      doctorName: doctor.name,
      patientId: currentUser.id,
      patientName: currentUser.name,
      department,
      status: 'Scheduled',
    };
    setAppointments(prev => [...prev, newAppt]);
    return true;
  }, [currentUser, getAvailableSlots]);

  const cancelAppointment = useCallback((appointmentId: string) => {
    setAppointments(prev =>
      prev.map(a => a.id === appointmentId ? { ...a, status: 'Cancelled' as const } : a)
    );
  }, []);

  const getDoctorAppointments = useCallback((doctorId: string): Appointment[] => {
    return appointments.filter(a => a.doctorId === doctorId);
  }, [appointments]);

  const getPatientAppointments = useCallback((patientId: string): Appointment[] => {
    return appointments.filter(a => a.patientId === patientId);
  }, [appointments]);

  return (
    <AppContext.Provider value={{
      currentUser, isAuthenticated, role: currentUser?.role ?? null,
      appointments, users: [...MOCK_DOCTORS, ...MOCK_PATIENTS],
      login, logout, bookAppointment, cancelAppointment,
      getAvailableSlots, getDoctorAppointments, getPatientAppointments,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
