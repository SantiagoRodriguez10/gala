// src/types/course.ts

export interface Course {
  id: number;
  title: string;
  description: string;
  image: string;
  videoUrl?: string;
  images?: string[];
}
