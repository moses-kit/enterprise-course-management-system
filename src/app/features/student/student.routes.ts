import { Routes } from "@angular/router";

export const STUDENT_ROUTES: Routes = [
  { path: "", loadComponent: () => import("./dashboard/student-dashboard.component").then((m) => m.StudentDashboardComponent), title: "Dashboard — EduLearn" },
  { path: "courses", loadComponent: () => import("./courses/my-courses.component").then((m) => m.MyCoursesComponent), title: "My Courses — EduLearn" },
  { path: "courses/:slug/learn", loadComponent: () => import("./player/course-player.component").then((m) => m.CoursePlayerComponent), title: "Learning — EduLearn" },
  { path: "checkout/:slug", loadComponent: () => import("./checkout/checkout.component").then((m) => m.CheckoutComponent), title: "Checkout — EduLearn" },
  { path: "assignments", loadComponent: () => import("./assignments/assignments.component").then((m) => m.AssignmentsComponent), title: "Assignments — EduLearn" },
  { path: "quizzes", loadComponent: () => import("./quizzes/quizzes.component").then((m) => m.QuizzesComponent), title: "Quizzes — EduLearn" },
  { path: "certificates", loadComponent: () => import("./certificates/certificates.component").then((m) => m.CertificatesComponent), title: "Certificates — EduLearn" },
  { path: "calendar", loadComponent: () => import("./calendar/calendar.component").then((m) => m.CalendarComponent), title: "Calendar — EduLearn" },
  { path: "messages", loadComponent: () => import("./messages/messages.component").then((m) => m.MessagesComponent), title: "Messages — EduLearn" },
  { path: "notifications", loadComponent: () => import("./notifications/notifications.component").then((m) => m.NotificationsComponent), title: "Notifications — EduLearn" },
  { path: "billing", loadComponent: () => import("./billing/billing.component").then((m) => m.BillingComponent), title: "Billing — EduLearn" },
  { path: "profile", loadComponent: () => import("./profile/profile.component").then((m) => m.ProfileComponent), title: "Profile — EduLearn" },
];
