export interface ProgressDto {
  id: number;
  studentId: number;
  completedLessons: number;
  averageGrade: number | null;
  strengths: string[];
  weaknesses: string[];
  updatedAt: string;
}

export interface TutorAnalyticsDto {
  totalStudents: number;
  totalLessons: number;
  completedLessons: number;
  upcomingLessons: number;
  averageGrade: number | null;
  studentsProgress: ProgressDto[];
}
