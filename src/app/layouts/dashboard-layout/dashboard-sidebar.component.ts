import { Component, computed, inject, input, output } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { IconComponent } from "../../shared/components/icon.component";
import { DASHBOARD_NAV, ROLE_LABELS } from "../../core/data/nav-config";
import { AuthService } from "../../core/services/auth.service";
import { UserRole } from "../../core/models";

@Component({
  selector: "app-dashboard-sidebar",
  standalone: true,
  imports: [RouterLink, RouterLinkActive, IconComponent],
  template: `
    <aside class="flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground">
      <div class="flex h-16 items-center gap-2 border-b border-sidebar-border px-5">
        <a routerLink="/" class="flex items-center gap-2">
          <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-accent text-sidebar-accent-foreground">
            <app-icon name="graduation-cap" [size]="20" />
          </span>
          <span class="font-display text-lg font-bold">EduLearn</span>
        </a>
      </div>

      <div class="border-b border-sidebar-border px-5 py-3">
        <span class="badge bg-sidebar-accent/15 text-sidebar-accent">{{ roleLabel() }} Portal</span>
      </div>

      <nav class="flex-1 overflow-y-auto px-3 py-4">
        @for (section of sections(); track section.title) {
          <div class="mb-5">
            <p class="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/40">{{ section.title }}</p>
            <ul class="space-y-1">
              @for (item of section.items; track item.route) {
                <li>
                  <a
                    [routerLink]="item.route"
                    routerLinkActive="bg-sidebar-accent text-sidebar-accent-foreground"
                    [routerLinkActiveOptions]="{ exact: item.route === dashboardRoot() }"
                    (click)="navigate.emit()"
                    class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent/15 hover:text-sidebar-foreground"
                  >
                    <app-icon [name]="item.icon" [size]="18" />
                    <span class="flex-1">{{ item.label }}</span>
                    @if (item.badge) {
                      <span class="badge bg-sidebar-accent text-sidebar-accent-foreground">{{ item.badge }}</span>
                    }
                  </a>
                </li>
              }
            </ul>
          </div>
        }
      </nav>

      <div class="border-t border-sidebar-border p-3">
        <div class="rounded-xl bg-sidebar-accent/10 p-4">
          <p class="text-sm font-semibold">Upgrade to Pro</p>
          <p class="mt-1 text-xs text-sidebar-foreground/60">Unlock unlimited courses and certificates.</p>
          <a routerLink="/pricing" class="btn-primary mt-3 w-full !py-2 text-xs">Upgrade Now</a>
        </div>
      </div>
    </aside>
  `,
})
export class DashboardSidebarComponent {
  private auth = inject(AuthService);
  role = input.required<UserRole>();
  navigate = output<void>();

  sections = computed(() => {
    const r = this.role();
    return r === "guest" ? [] : DASHBOARD_NAV[r];
  });
  roleLabel = computed(() => ROLE_LABELS[this.role()]);
  dashboardRoot = computed(() => `/${this.role()}`);
}
