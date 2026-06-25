import { Component, computed, inject, OnInit, signal } from "@angular/core";
import { ActivatedRoute, Router, RouterOutlet } from "@angular/router";
import { DashboardSidebarComponent } from "./dashboard-sidebar.component";
import { DashboardTopbarComponent } from "./dashboard-topbar.component";
import { AuthService } from "../../core/services/auth.service";
import { UserRole } from "../../core/models";

@Component({
  selector: "app-dashboard-layout",
  standalone: true,
  imports: [RouterOutlet, DashboardSidebarComponent, DashboardTopbarComponent],
  template: `
    <div class="flex h-screen overflow-hidden bg-background">
      <!-- Desktop sidebar -->
      <div class="hidden shrink-0 border-r border-sidebar-border lg:block">
        <app-dashboard-sidebar [role]="role()" />
      </div>

      <!-- Mobile sidebar -->
      @if (mobileOpen()) {
        <div class="fixed inset-0 z-50 lg:hidden">
          <div class="absolute inset-0 bg-black/50" (click)="mobileOpen.set(false)"></div>
          <div class="absolute left-0 top-0 h-full">
            <app-dashboard-sidebar [role]="role()" (navigate)="mobileOpen.set(false)" />
          </div>
        </div>
      }

      <div class="flex min-w-0 flex-1 flex-col">
        <app-dashboard-topbar (toggleSidebar)="mobileOpen.set(true)" />
        <main class="flex-1 overflow-y-auto">
          <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <router-outlet />
          </div>
        </main>
      </div>
    </div>
  `,
})
export class DashboardLayoutComponent implements OnInit {
  private auth = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  mobileOpen = signal(false);
  role = computed<UserRole>(() => this.auth.role());

  ngOnInit(): void {
    const required = this.route.snapshot.data["role"] as UserRole | undefined;
    if (required && this.auth.role() !== required) {
      // Auto-login as the demo user for this portal so the UI is explorable.
      this.auth.loginAs(required);
    }
  }
}
