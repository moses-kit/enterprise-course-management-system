import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "",
    loadComponent: () => import("./layouts/public-layout/public-layout.component").then((m) => m.PublicLayoutComponent),
    loadChildren: () => import("./features/public/public.routes").then((m) => m.PUBLIC_ROUTES),
  },
  {
    path: "auth",
    loadComponent: () => import("./layouts/auth-layout/auth-layout.component").then((m) => m.AuthLayoutComponent),
    loadChildren: () => import("./features/auth/auth.routes").then((m) => m.AUTH_ROUTES),
  },
  {
    path: "student",
    loadComponent: () => import("./layouts/dashboard-layout/dashboard-layout.component").then((m) => m.DashboardLayoutComponent),
    data: { role: "student" },
    loadChildren: () => import("./features/student/student.routes").then((m) => m.STUDENT_ROUTES),
  },
  {
    path: "instructor",
    loadComponent: () => import("./layouts/dashboard-layout/dashboard-layout.component").then((m) => m.DashboardLayoutComponent),
    data: { role: "instructor" },
    loadChildren: () => import("./features/instructor/instructor.routes").then((m) => m.INSTRUCTOR_ROUTES),
  },
  {
    path: "admin",
    loadComponent: () => import("./layouts/dashboard-layout/dashboard-layout.component").then((m) => m.DashboardLayoutComponent),
    data: { role: "admin" },
    loadChildren: () => import("./features/admin/admin.routes").then((m) => m.ADMIN_ROUTES),
  },
  {
    path: "super-admin",
    loadComponent: () => import("./layouts/dashboard-layout/dashboard-layout.component").then((m) => m.DashboardLayoutComponent),
    data: { role: "super-admin" },
    loadChildren: () => import("./features/super-admin/super-admin.routes").then((m) => m.SUPER_ADMIN_ROUTES),
  },
  { path: "**", redirectTo: "" },
];
