import { Routes } from "@angular/router";

export const AUTH_ROUTES: Routes = [
  { path: "", redirectTo: "login", pathMatch: "full" },
  { path: "login", loadComponent: () => import("./login/login.component").then((m) => m.LoginComponent), title: "Log in — EduLearn" },
  { path: "register", loadComponent: () => import("./register/register.component").then((m) => m.RegisterComponent), title: "Create account — EduLearn" },
  { path: "forgot-password", loadComponent: () => import("./forgot-password/forgot-password.component").then((m) => m.ForgotPasswordComponent), title: "Forgot password — EduLearn" },
  { path: "reset-password", loadComponent: () => import("./reset-password/reset-password.component").then((m) => m.ResetPasswordComponent), title: "Reset password — EduLearn" },
  { path: "verify-email", loadComponent: () => import("./verify-email/verify-email.component").then((m) => m.VerifyEmailComponent), title: "Verify email — EduLearn" },
  { path: "two-factor", loadComponent: () => import("./two-factor/two-factor.component").then((m) => m.TwoFactorComponent), title: "Two-factor — EduLearn" },
];
