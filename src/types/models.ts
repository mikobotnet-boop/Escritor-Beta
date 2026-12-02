export interface Chapter {
  id: string;
  projectId: string;
  title: string;
  content: string;
  order: number;
  updatedAt: number;
}
export interface Project {
  id: string;
  title: string;
  description: string;
  cover?: string;
  createdAt: number;
  updatedAt: number;
}
export type Screen = 'library' | 'project' | 'reader' | 'editor' | 'settings';
export type ViewMode = 'grid' | 'list';