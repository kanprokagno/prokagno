export interface BlogPost {
  id: string;
  title: string;
  description: string | null;
  content: string | null;
  author: string | null;
  image: string | null;
  publishedAt: string | null;
  tags: string[];
}

export interface CourseUnit {
  unit: string | number;
  title: string;
  duration: string | null;
  topics: string[];
}

export interface CourseGuidelines {
  dos: string[];
  donts: string[];
}

export interface OptionalCourseContent {
  title: string | null;
  topics: string[];
}

export interface CourseProgram {
  id: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  content: string | null;
  author: string | null;
  instructor: string | null;
  image: string | null;
  duration: string | null;
  price: number | null;
  seatsAvailable: number | null;
  timeToRead: string | null;
  publishedAt: string | null;
  courseObjectives: string[];
  courseOutcomes: string[];
  courseSyllabus: CourseUnit[];
  guidelines: CourseGuidelines | null;
  optionalContent: OptionalCourseContent | null;
}

export interface QueryResult<T> {
  data: T;
  error: string | null;
}