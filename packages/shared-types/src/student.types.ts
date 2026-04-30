export interface StudentDto {
  id: number;
  tutorId: number;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  level: string | null;
  notes: string | null;
  createdAt: string;
}

export interface CreateStudentDto {
  email: string;
  firstName: string;
  lastName: string;
  subject: string;
  level?: string;
  notes?: string;
}

export interface UpdateStudentDto {
  firstName?: string;
  lastName?: string;
  subject?: string;
  level?: string;
  notes?: string;
}
