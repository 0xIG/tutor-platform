export type LessonStatus = 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';

export interface LessonDto {
  id: number;
  tutorId: number;
  studentId: number;
  title: string;
  dateTime: string;
  duration: number;
  status: LessonStatus;
  meetingLink: string | null;
  notes: string | null;
  createdAt: string;
}

export interface CreateLessonDto {
  studentId: number;
  title: string;
  dateTime: string;
  duration: number;
  meetingLink?: string;
  notes?: string;
}

export interface UpdateLessonDto {
  title?: string;
  dateTime?: string;
  duration?: number;
  status?: LessonStatus;
  meetingLink?: string;
  notes?: string;
}
