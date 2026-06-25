import { Component, inject, output, signal } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { IconComponent } from "../../shared/components/icon.component";
import { ThemeService } from "../../core/services/theme.service";
import { AuthService } from "../../core/services/auth.service";
import { DataService } from "../../core/services/data.service";

@Component({
  selector: "app-dashboard-topbar",
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <header class="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-lg sm:px-6">
      <button (click)="toggleSidebar.emit()" class="btn-ghost h-9 w-9 !p-0 lg:hidden" aria-label="Menu">
        <app-icon name="menu" [size]="20" />
      </button>

      <div class="relative hidden flex-1 max-w-md sm:block">
        <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          <app-icon name="search" [size]="18" />
        </span>
        <input type="search" placeholder="Search courses, students, lessons..."
               class="input-field !pl-10" />
      </div>

      <div class="flex flex-1 items-center justify-end gap-1.5 sm:flex-none">
        <button (click)="theme.toggle()" class="btn-ghost h-9 w-9 !p-0" aria-label="Toggle theme">
          <app-icon [name]="theme.isDark() ? 'sun' : 'moon'" [size]="18" />
        </button>

        <!-- Notifications -->
        <div class="relative">
          <button (click)="toggle('notif')" class="btn-ghost relative h-9 w-9 !p-0" aria-label="Notifications">
            <app-icon name="bell" [size]="18" />
            <span class="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive"></span>
          </button>
          @if (open() === 'notif') {
            <div class="absolute right-0 top-12 z-50 w-80 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
              <div class="flex items-center justify-between border-b border-border px-4 py-3">
                <p class="text-sm font-semibold">Notifications</p>
                <button class="text-xs font-medium text-primary">Mark all read</button>
              </div>
              <div class="max-h-80 overflow-y-auto">
                @for (n of data.notifications; track n.id) {
                  <div class="flex gap-3 border-b border-border px-4 py-3 last:border-0 hover:bg-muted/50" [class.bg-muted]="!n.read && false">
                    <span class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full" [class]="iconBg(n.type)">
                      <app-icon [name]="iconFor(n.type)" [size]="15" />
                    </span>
                    <div class="min-w-0">
                      <p class="text-sm font-medium">{{ n.title }}</p>
                      <p class="truncate text-xs text-muted-foreground">{{ n.message }}</p>
                      <p class="mt-0.5 text-xs text-muted-foreground/70">{{ n.time }}</p>
                    </div>
                  </div>
                }
              </div>
              <a class="block border-t border-border py-2.5 text-center text-sm font-medium text-primary hover:bg-muted">View all</a>
            </div>
          }
        </div>

        <!-- User menu -->
        <div class="relative">
          <button (click)="toggle('user')" class="flex items-center gap-2 rounded-lg p-1 pr-2 transition-colors hover:bg-muted">
            <img [src]="auth.currentUser()?.avatar" alt="" class="h-8 w-8 rounded-full object-cover" />
            <span class="hidden text-sm font-medium sm:block">{{ auth.currentUser()?.firstName }}</span>
            <app-icon name="chevron-down" [size]="16" class="hidden text-muted-foreground sm:block" />
          </button>
          @if (open() === 'user') {
            <div class="absolute right-0 top-12 z-50 w-60 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
              <div class="border-b border-border px-4 py-3">
                <p class="text-sm font-semibold">{{ auth.currentUser()?.firstName }} {{ auth.currentUser()?.lastName }}</p>
                <p class="truncate text-xs text-muted-foreground">{{ auth.currentUser()?.email }}</p>
              </div>
              <div class="py-1">
                <a [routerLink]="profileRoute()" (click)="open.set(null)" class="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted">
                  <app-icon name="user" [size]="16" /> Profile
                </a>
                <a routerLink="/" (click)="open.set(null)" class="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted">
                  <app-icon name="home" [size]="16" /> Public Site
                </a>
                <button class="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-muted" (click)="switchRole()">
                  <app-icon name="refresh-cw" [size]="16" /> Switch Role
                </button>
              </div>
              <div class="border-t border-border py-1">
                <button (click)="logout()" class="flex w-full items-center gap-3 px-4 py-2 text-sm text-destructive hover:bg-destructive/10">
                  <app-icon name="log-out" [size]="16" /> Log out
                </button>
              </div>
            </div>
          }
        </div>
      </div>
    </header>
  `,
})
export class DashboardTopbarComponent {
  theme = inject(ThemeService);
  auth = inject(AuthService);
  data = inject(DataService);
  private router = inject(Router);

  toggleSidebar = output<void>();
  open = signal<"notif" | "user" | null>(null);

  toggle(menu: "notif" | "user") {
    this.open.set(this.open() === menu ? null : menu);
  }

  profileRoute() {
    return `/${this.auth.role()}/profile`;
  }

  switchRole() {
    this.open.set(null);
    this.router.navigate(["/auth/login"]);
  }

  logout() {
    this.auth.logout();
    this.router.navigate(["/"]);
  }

  iconFor(type: string) {
    return { info: "info", success: "check-circle", warning: "alert-triangle", course: "book-open" }[type] ?? "bell";
  }
  iconBg(type: string) {
    return {
      info: "bg-primary/15 text-primary",
      success: "bg-success/15 text-success",
      warning: "bg-warning/15 text-warning",
      course: "bg-accent/15 text-accent",
    }[type] ?? "bg-muted text-muted-foreground";
  }
}
