export type HomeworkStatus = 'ASSIGNED' | 'SUBMITTED' | 'GRADED';

export interface HomeworkDto {
  id: number;
  tutorId: number;
  studentId: number;
  title: string;
  description: string | null;
  fileUrls: string[];
  dueDate: string;
  status: HomeworkStatus;
  grade: number | null;
  feedback: string | null;
  createdAt: string;
}

export interface CreateHomeworkDto {
  studentId: number;
  title: string;
  description?: string;
  fileUrls?: string[];
  dueDate: string;
}

export interface UpdateHomeworkDto {
  title?: string;
  description?: string;
  fileUrls?: string[];
  dueDate?: string;
  status?: HomeworkStatus;
  grade?: number;
  feedback?: string;
}
