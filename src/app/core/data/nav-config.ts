import { NavItem, UserRole } from "../models";

interface NavSection {
  title: string;
  items: NavItem[];
}

export const DASHBOARD_NAV: Record<Exclude<UserRole, "guest">, NavSection[]> = {
  student: [
    {
      title: "Learning",
      items: [
        { label: "Dashboard", icon: "layout-dashboard", route: "/student" },
        { label: "My Courses", icon: "book-open", route: "/student/courses" },
        { label: "Assignments", icon: "clipboard-list", route: "/student/assignments", badge: 2 },
        { label: "Quizzes", icon: "file-check", route: "/student/quizzes" },
        { label: "Certificates", icon: "award", route: "/student/certificates" },
        { label: "Calendar", icon: "calendar", route: "/student/calendar" },
      ],
    },
    {
      title: "Account",
      items: [
        { label: "Messages", icon: "message-square", route: "/student/messages", badge: 4 },
        { label: "Notifications", icon: "bell", route: "/student/notifications" },
        { label: "Billing", icon: "credit-card", route: "/student/billing" },
        { label: "Profile", icon: "user", route: "/student/profile" },
      ],
    },
  ],
  instructor: [
    {
      title: "Teaching",
      items: [
        { label: "Dashboard", icon: "layout-dashboard", route: "/instructor" },
        { label: "My Courses", icon: "book-open", route: "/instructor/courses" },
        { label: "Course Builder", icon: "layers", route: "/instructor/builder" },
        { label: "Students", icon: "users", route: "/instructor/students" },
        { label: "Reviews", icon: "star", route: "/instructor/reviews" },
      ],
    },
    {
      title: "Business",
      items: [
        { label: "Earnings", icon: "wallet", route: "/instructor/earnings" },
        { label: "Messages", icon: "message-square", route: "/instructor/messages", badge: 3 },
        { label: "Profile", icon: "user", route: "/instructor/profile" },
      ],
    },
  ],
  admin: [
    {
      title: "Overview",
      items: [{ label: "Dashboard", icon: "layout-dashboard", route: "/admin" }],
    },
    {
      title: "Management",
      items: [
        { label: "Users", icon: "users", route: "/admin/users" },
        { label: "Courses", icon: "book-open", route: "/admin/courses" },
        { label: "Categories", icon: "grid-3x3", route: "/admin/categories" },
        { label: "Enrollments", icon: "graduation-cap", route: "/admin/enrollments" },
        { label: "Payments", icon: "credit-card", route: "/admin/payments" },
        { label: "Coupons", icon: "tag", route: "/admin/coupons" },
        { label: "Reviews", icon: "star", route: "/admin/reviews" },
      ],
    },
    {
      title: "Insights",
      items: [{ label: "Reports", icon: "bar-chart-3", route: "/admin/reports" }],
    },
  ],
  "super-admin": [
    {
      title: "Platform",
      items: [
        { label: "Overview", icon: "layout-dashboard", route: "/super-admin" },
        { label: "Organizations", icon: "building-2", route: "/super-admin/tenants" },
        { label: "Analytics", icon: "pie-chart", route: "/super-admin/analytics" },
      ],
    },
    {
      title: "Control",
      items: [
        { label: "Roles & Permissions", icon: "shield-check", route: "/super-admin/roles" },
        { label: "System Settings", icon: "settings", route: "/super-admin/settings" },
        { label: "Audit Logs", icon: "file-text", route: "/super-admin/audit" },
        { label: "Backup & Restore", icon: "database", route: "/super-admin/backup" },
      ],
    },
  ],
};

export const ROLE_LABELS: Record<UserRole, string> = {
  guest: "Guest",
  student: "Student",
  instructor: "Instructor",
  admin: "Administrator",
  "super-admin": "Super Admin",
};
