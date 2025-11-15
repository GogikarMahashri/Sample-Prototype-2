export type Patient = {
  photoUrl: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  diseases: string;
  symptoms: string;
  contactNumber: string;
  email: string;
  doctorName: string;
  hospitalName: string;
  lastConsultation: Date;
  nextConsultation: Date;
};

export type Medication = {
  id: number;
  name: string;
  dosage: string;
  time: 'Morning' | 'Afternoon' | 'Night';
  shape: 'round' | 'oval' | 'diamond';
  color: string;
};

export const patientData: Patient = {
  photoUrl: 'https://picsum.photos/seed/patient1/200/200',
  name: 'John Doe',
  age: 72,
  gender: 'Male',
  bloodGroup: 'O+',
  diseases: 'Hypertension, Type 2 Diabetes',
  symptoms: 'Occasional headaches, fatigue',
  contactNumber: '+1 (555) 123-4567',
  email: 'john.doe@example.com',
  doctorName: 'Dr. Alice Smith',
  hospitalName: 'General Hospital',
  lastConsultation: new Date('2024-05-15'),
  nextConsultation: new Date('2024-08-15'),
};

export const medicationSchedule: Medication[] = [
  {
    id: 1,
    name: 'Metformin',
    dosage: '500 mg',
    time: 'Morning',
    shape: 'oval',
    color: '#FFC0CB', // Pink
  },
  {
    id: 2,
    name: 'Lisinopril',
    dosage: '10 mg',
    time: 'Morning',
    shape: 'round',
    color: '#ADD8E6', // Light Blue
  },
  {
    id: 3,
    name: 'Aspirin',
    dosage: '81 mg',
    time: 'Afternoon',
    shape: 'round',
    color: '#F0E68C', // Khaki
  },
  {
    id: 4,
    name: 'Atorvastatin',
    dosage: '20 mg',
    time: 'Night',
    shape: 'diamond',
    color: '#FFFFFF', // White
  },
    {
    id: 5,
    name: 'Vitamin D',
    dosage: '1000 IU',
    time: 'Morning',
    shape: 'round',
    color: '#FFD700', // Gold
  },
];
