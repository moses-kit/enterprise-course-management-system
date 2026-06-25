import { Injectable } from "@angular/core";
import {
  BLOG_POSTS,
  CATEGORIES,
  CERTIFICATES,
  COURSES,
  INSTRUCTORS,
  INVOICES,
  NOTIFICATIONS,
  PRICING_PLANS,
} from "../data/mock-data";
import { Course, EnrolledCourse } from "../models";

@Injectable({ providedIn: "root" })
export class DataService {
  readonly categories = CATEGORIES;
  readonly instructors = INSTRUCTORS;
  readonly courses = COURSES;
  readonly blogPosts = BLOG_POSTS;
  readonly pricingPlans = PRICING_PLANS;
  readonly certificates = CERTIFICATES;
  readonly invoices = INVOICES;
  readonly notifications = NOTIFICATIONS;

  getCourseBySlug(slug: string): Course | undefined {
    return this.courses.find((c) => c.slug === slug);
  }

  getCourseById(id: string): Course | undefined {
    return this.courses.find((c) => c.id === id);
  }

  getFeaturedCourses(): Course[] {
    return this.courses.slice(0, 8);
  }

  getRelatedCourses(course: Course): Course[] {
    return this.courses.filter((c) => c.category === course.category && c.id !== course.id).slice(0, 3);
  }

  getEnrolledCourses(): EnrolledCourse[] {
    const progresses = [68, 100, 24, 100, 45, 12];
    return this.courses.slice(0, 6).map((course, i) => ({
      course,
      progress: progresses[i],
      lastAccessed: ["Today", "2 days ago", "Yesterday", "1 week ago", "3 days ago", "Today"][i],
      completed: progresses[i] === 100,
      certificateId: progresses[i] === 100 ? `EDU-2025-${course.id.toUpperCase()}` : undefined,
    }));
  }

  getWishlist(): Course[] {
    return this.courses.slice(8, 11);
  }
}
