import { Injectable, computed, signal } from "@angular/core";
import { User, UserRole } from "../models";

const DEMO_USERS: Record<UserRole, User> = {
  guest: {
    id: "u0", firstName: "Guest", lastName: "User", email: "guest@edulearn.io",
    role: "guest", avatar: "/students/student-1.jpg", joinedAt: "2025-01-01", status: "active",
  },
  student: {
    id: "u1", firstName: "Alex", lastName: "Morgan", email: "alex.morgan@edulearn.io",
    phone: "+1 555 0142", role: "student", avatar: "/students/student-1.jpg", joinedAt: "2024-09-12", status: "active",
  },
  instructor: {
    id: "u2", firstName: "Sarah", lastName: "Chen", email: "sarah.chen@edulearn.io",
    phone: "+1 555 0190", role: "instructor", avatar: "/instructors/instructor-1.jpg", joinedAt: "2023-03-04", status: "active",
  },
  admin: {
    id: "u3", firstName: "Jordan", lastName: "Lee", email: "jordan.lee@edulearn.io",
    phone: "+1 555 0177", role: "admin", avatar: "/instructors/instructor-4.jpg", joinedAt: "2022-06-21", status: "active",
  },
  "super-admin": {
    id: "u4", firstName: "Taylor", lastName: "Reed", email: "taylor.reed@edulearn.io",
    phone: "+1 555 0100", role: "super-admin", avatar: "/instructors/instructor-2.jpg", joinedAt: "2021-01-15", status: "active",
  },
};

@Injectable({ providedIn: "root" })
export class AuthService {
  readonly currentUser = signal<User | null>(this.restore());
  readonly isAuthenticated = computed(() => this.currentUser() !== null);
  readonly role = computed<UserRole>(() => this.currentUser()?.role ?? "guest");

  private restore(): User | null {
    if (typeof localStorage === "undefined") return null;
    const stored = localStorage.getItem("edulearn-user");
    return stored ? (JSON.parse(stored) as User) : null;
  }

  loginAs(role: UserRole): User {
    const user = DEMO_USERS[role];
    this.currentUser.set(user);
    localStorage.setItem("edulearn-user", JSON.stringify(user));
    return user;
  }

  login(_email: string, _password: string): User {
    // Mock login — always returns the student demo account.
    return this.loginAs("student");
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem("edulearn-user");
  }

  dashboardRoute(): string {
    switch (this.role()) {
      case "instructor": return "/instructor";
      case "admin": return "/admin";
      case "super-admin": return "/super-admin";
      case "student": return "/student";
      default: return "/auth/login";
    }
  }
}
