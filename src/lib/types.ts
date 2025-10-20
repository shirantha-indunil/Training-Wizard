export type Employee = {
  id: string;
  name: string;
  email: string;
  designation: string;
  department: string;
  avatar: string;
  managerId: string | null;
};

export type Program = {
  id: string;
  title: string;
  category: 'Technical' | 'Soft Skills' | 'Compliance' | 'Induction';
  objectives: string;
  targetAudience: string;
  deliveryType: 'Classroom' | 'Virtual' | 'Hybrid' | 'On-the-job';
  durationHours: number;
};

export type Session = {
  id: string;
  programId: string;
  startDateTime: Date;
  endDateTime: Date;
  venue: string;
  capacity: number;
  status: 'Planned' | 'Published' | 'Closed';
  trainer: string;
};

export type Enrollment = {
  sessionId: string;
  employeeId: string;
  status: 'Enrolled' | 'Waitlisted' | 'Completed' | 'No-show';
  attendance: 'Present' | 'Absent' | null;
};
