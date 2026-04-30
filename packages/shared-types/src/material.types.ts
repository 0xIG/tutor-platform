export interface MaterialDto {
  id: number;
  tutorId: number;
  title: string;
  description: string | null;
  fileUrl: string | null;
  subject: string;
  tags: string[];
  createdAt: string;
}

export interface CreateMaterialDto {
  title: string;
  description?: string;
  fileUrl?: string;
  subject: string;
  tags?: string[];
}

export interface UpdateMaterialDto {
  title?: string;
  description?: string;
  fileUrl?: string;
  subject?: string;
  tags?: string[];
}
