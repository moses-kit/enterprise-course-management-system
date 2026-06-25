import { Component, inject, signal } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { IconComponent } from "../../shared/components/icon.component";
import { ThemeService } from "../../core/services/theme.service";
import { AuthService } from "../../core/services/auth.service";

@Component({
  selector: "app-public-navbar",
  standalone: true,
  imports: [RouterLink, RouterLinkActive, IconComponent],
  template: `
    <header class="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-lg">
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a routerLink="/" class="flex items-center gap-2">
          <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <app-icon name="graduation-cap" [size]="20" />
          </span>
          <span class="font-display text-lg font-bold tracking-tight">EduLearn</span>
        </a>

        <nav class="hidden items-center gap-1 md:flex">
          @for (link of links; track link.route) {
            <a
              [routerLink]="link.route"
              routerLinkActive="text-primary"
              [routerLinkActiveOptions]="{ exact: link.route === '/' }"
              class="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >{{ link.label }}</a>
          }
        </nav>

        <div class="flex items-center gap-2">
          <button (click)="theme.toggle()" class="btn-ghost h-9 w-9 !p-0" aria-label="Toggle theme">
            <app-icon [name]="theme.isDark() ? 'sun' : 'moon'" [size]="18" />
          </button>
          <a routerLink="/auth/login" class="btn-ghost hidden sm:inline-flex">Log in</a>
          <a routerLink="/auth/register" class="btn-primary hidden sm:inline-flex">Get Started</a>
          <button (click)="mobileOpen.set(!mobileOpen())" class="btn-ghost h-9 w-9 !p-0 md:hidden" aria-label="Menu">
            <app-icon [name]="mobileOpen() ? 'x' : 'menu'" [size]="20" />
          </button>
        </div>
      </div>

      @if (mobileOpen()) {
        <div class="border-t border-border bg-background px-4 py-3 md:hidden">
          <nav class="flex flex-col gap-1">
            @for (link of links; track link.route) {
              <a [routerLink]="link.route" (click)="mobileOpen.set(false)"
                 class="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">{{ link.label }}</a>
            }
            <div class="mt-2 flex gap-2">
              <a routerLink="/auth/login" class="btn-outline flex-1">Log in</a>
              <a routerLink="/auth/register" class="btn-primary flex-1">Get Started</a>
            </div>
          </nav>
        </div>
      }
    </header>
  `,
})
export class PublicNavbarComponent {
  theme = inject(ThemeService);
  auth = inject(AuthService);
  mobileOpen = signal(false);

  links = [
    { label: "Home", route: "/" },
    { label: "Courses", route: "/courses" },
    { label: "Pricing", route: "/pricing" },
    { label: "Blog", route: "/blog" },
    { label: "About", route: "/about" },
    { label: "Contact", route: "/contact" },
  ];
}
