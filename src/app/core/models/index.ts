export type UserRole = "guest" | "student" | "instructor" | "admin" | "super-admin";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar: string;
  joinedAt: string;
  status: "active" | "suspended" | "pending";
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  courseCount: number;
  color: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: "video" | "quiz" | "reading" | "assignment";
  preview?: boolean;
  completed?: boolean;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Review {
  id: string;
  studentName: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  language: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  studentCount: number;
  duration: string;
  lessonCount: number;
  thumbnail: string;
  instructor: Instructor;
  modules: Module[];
  requirements: string[];
  outcomes: string[];
  reviews: Review[];
  bestseller?: boolean;
  updatedAt: string;
  status: "published" | "draft" | "pending" | "archived";
}

export interface Instructor {
  id: string;
  name: string;
  title: string;
  avatar: string;
  rating: number;
  studentCount: number;
  courseCount: number;
  bio?: string;
}

export interface EnrolledCourse {
  course: Course;
  progress: number;
  lastAccessed: string;
  completed: boolean;
  certificateId?: string;
}

export interface Quiz {
  id: string;
  title: string;
  course: string;
  questions: number;
  duration: string;
  status: "available" | "completed" | "locked";
  score?: number;
}

export interface Assignment {
  id: string;
  title: string;
  course: string;
  dueDate: string;
  status: "pending" | "submitted" | "graded";
  grade?: string;
}

export interface Certificate {
  id: string;
  courseTitle: string;
  studentName: string;
  issuedDate: string;
  credentialId: string;
}

export interface Invoice {
  id: string;
  courseTitle: string;
  date: string;
  amount: number;
  status: "paid" | "pending" | "refunded";
  method: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "info" | "success" | "warning" | "course";
}

export interface NavItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  authorAvatar: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export interface PricingPlan {
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}
