export type Role = 'patient' | 'doctor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department?: string;
}

export type AppointmentStatus = 'Scheduled' | 'Completed' | 'Cancelled';

export interface Appointment {
  id: string;
  date: string;
  time: string;
  doctorId: string;
  doctorName: string;
  patientId: string;
  patientName: string;
  department: string;
  status: AppointmentStatus;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export const DEPARTMENTS = ['Cardiology', 'Neurology', 'Internal Medicine'] as const;

export const MOCK_DOCTORS: User[] = [
  { id: 'doc-1', name: 'Dr. Sarah Johnson', email: 'sarah.johnson@mayo.edu', role: 'doctor', department: 'Cardiology' },
  { id: 'doc-2', name: 'Dr. Michael Chen', email: 'michael.chen@mayo.edu', role: 'doctor', department: 'Neurology' },
  { id: 'doc-3', name: 'Dr. Emily Parker', email: 'emily.parker@mayo.edu', role: 'doctor', department: 'Internal Medicine' },
];

export const MOCK_PATIENTS: User[] = [
  { id: 'pat-1', name: 'John Smith', email: 'john.smith@email.com', role: 'patient' },
  { id: 'pat-2', name: 'Maria Garcia', email: 'maria.garcia@email.com', role: 'patient' },
  { id: 'pat-3', name: 'James Wilson', email: 'james.wilson@email.com', role: 'patient' },
];

export const ALL_TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM',
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-1',
    date: '2026-06-20',
    time: '09:00 AM',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Johnson',
    patientId: 'pat-1',
    patientName: 'John Smith',
    department: 'Cardiology',
    status: 'Scheduled',
  },
  {
    id: 'apt-2',
    date: '2026-06-20',
    time: '10:30 AM',
    doctorId: 'doc-2',
    doctorName: 'Dr. Michael Chen',
    patientId: 'pat-2',
    patientName: 'Maria Garcia',
    department: 'Neurology',
    status: 'Scheduled',
  },
  {
    id: 'apt-3',
    date: '2026-06-21',
    time: '01:00 PM',
    doctorId: 'doc-3',
    doctorName: 'Dr. Emily Parker',
    patientId: 'pat-1',
    patientName: 'John Smith',
    department: 'Internal Medicine',
    status: 'Scheduled',
  },
  {
    id: 'apt-4',
    date: '2026-06-19',
    time: '11:00 AM',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Johnson',
    patientId: 'pat-3',
    patientName: 'James Wilson',
    department: 'Cardiology',
    status: 'Completed',
  },
];
