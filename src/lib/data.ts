import type { Employee, Program, Session, Enrollment } from '@/lib/types';

export const employees: Employee[] = [
  { id: 'emp-001', name: 'Sarah Johnson', email: 'sarah.j@example.com', designation: 'Software Engineer', department: 'Technology', avatar: 'avatar-1', managerId: 'emp-004' },
  { id: 'emp-002', name: 'Michael Smith', email: 'michael.s@example.com', designation: 'Product Manager', department: 'Product', avatar: 'avatar-2', managerId: null },
  { id: 'emp-003', name: 'Emily Davis', email: 'emily.d@example.com', designation: 'UX Designer', department: 'Design', avatar: 'avatar-3', managerId: 'emp-002' },
  { id: 'emp-004', name: 'David Chen', email: 'david.c@example.com', designation: 'Engineering Lead', department: 'Technology', avatar: 'avatar-4', managerId: null },
  { id: 'emp-005', name: 'Jessica Williams', email: 'jessica.w@example.com', designation: 'Data Analyst', department: 'Analytics', avatar: 'avatar-5', managerId: 'emp-004' },
  { id: 'emp-006', name: 'Chris Rodriguez', email: 'chris.r@example.com', designation: 'Marketing Specialist', department: 'Marketing', avatar: 'avatar-6', managerId: null },
  { id: 'emp-007', name: 'Linda Miller', email: 'linda.m@example.com', designation: 'HR Business Partner', department: 'Human Resources', avatar: 'avatar-7', managerId: null },
  { id: 'emp-008', name: 'Robert Brown', email: 'robert.b@example.com', designation: 'Junior Developer', department: 'Technology', avatar: 'avatar-8', managerId: 'emp-004' },
];

export const programs: Program[] = [
  {
    id: 'prog-01',
    title: 'Advanced React Patterns',
    category: 'Technical',
    objectives: 'Master advanced concepts in React for scalable applications.',
    targetAudience: 'Senior Software Engineers',
    deliveryType: 'Virtual',
    durationHours: 16,
  },
  {
    id: 'prog-02',
    title: 'Leadership for New Managers',
    category: 'Soft Skills',
    objectives: 'Develop essential leadership and communication skills.',
    targetAudience: 'Newly promoted managers',
    deliveryType: 'Hybrid',
    durationHours: 24,
  },
  {
    id: 'prog-03',
    title: 'Cybersecurity Awareness 2024',
    category: 'Compliance',
    objectives: 'Understand and mitigate common cybersecurity threats.',
    targetAudience: 'All Employees',
    deliveryType: 'Virtual',
    durationHours: 2,
  },
  {
    id: 'prog-04',
    title: 'New Hire Induction',
    category: 'Induction',
    objectives: 'Onboard new employees to company culture, tools, and processes.',
    targetAudience: 'New Joiners',
    deliveryType: 'Classroom',
    durationHours: 8,
  },
];

export const sessions: Session[] = [
  {
    id: 'sess-001',
    programId: 'prog-01',
    startDateTime: new Date(new Date().setDate(new Date().getDate() + 7)),
    endDateTime: new Date(new Date().setDate(new Date().getDate() + 9)),
    venue: 'Virtual (Zoom)',
    capacity: 20,
    status: 'Published',
    trainer: 'Jane Doe',
  },
  {
    id: 'sess-002',
    programId: 'prog-02',
    startDateTime: new Date(new Date().setDate(new Date().getDate() + 14)),
    endDateTime: new Date(new Date().setDate(new Date().getDate() + 17)),
    venue: 'HQ, Room 404 & Virtual',
    capacity: 15,
    status: 'Published',
    trainer: 'John Maxwell',
  },
  {
    id: 'sess-003',
    programId: 'prog-03',
    startDateTime: new Date(new Date().setDate(new Date().getDate() + 1)),
    endDateTime: new Date(new Date().setDate(new Date().getDate() + 1)),
    venue: 'Virtual (Self-paced)',
    capacity: 100,
    status: 'Published',
    trainer: 'Security Team',
  },
  {
    id: 'sess-004',
    programId: 'prog-04',
    startDateTime: new Date(),
    endDateTime: new Date(),
    venue: 'Training Room 1',
    capacity: 25,
    status: 'Closed',
    trainer: 'HR Department',
  },
];

export const enrollments: Enrollment[] = [
  { sessionId: 'sess-001', employeeId: 'emp-001', status: 'Enrolled', attendance: null },
  { sessionId: 'sess-001', employeeId: 'emp-004', status: 'Enrolled', attendance: null },
  { sessionId: 'sess-001', employeeId: 'emp-008', status: 'Enrolled', attendance: null },
  { sessionId: 'sess-002', employeeId: 'emp-004', status: 'Enrolled', attendance: null },
  { sessionId: 'sess-003', employeeId: 'emp-001', status: 'Enrolled', attendance: null },
  { sessionId: 'sess-003', employeeId: 'emp-002', status: 'Enrolled', attendance: null },
  { sessionId: 'sess-003', employeeId: 'emp-003', status: 'Enrolled', attendance: null },
  { sessionId: 'sess-003', employeeId: 'emp-005', status: 'Waitlisted', attendance: null },
  { sessionId: 'sess-004', employeeId: 'emp-001', status: 'Completed', attendance: 'Present' },
  { sessionId: 'sess-004', employeeId: 'emp-002', status: 'Completed', attendance: 'Present' },
  { sessionId: 'sess-004', employeeId: 'emp-003', status: 'No-show', attendance: 'Absent' },
];
