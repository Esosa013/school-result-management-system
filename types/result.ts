import { ObjectId } from 'mongodb';

export interface CourseResult {
  course: string;
  score: number;
  grade: string;
}

export interface Result {
  _id?: string | ObjectId;
  studentId: string;
  name: string;
  department: string;
  level: 100 | 200 | 300 | 400;
  semester: 'first' | 'second';
  courses: CourseResult[];
  GPA?: number;
}