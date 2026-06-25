import { Component } from "@angular/core";
import { RouterLink, RouterOutlet } from "@angular/router";
import { IconComponent } from "../../shared/components/icon.component";

@Component({
  selector: "app-auth-layout",
  standalone: true,
  imports: [RouterOutlet, RouterLink, IconComponent],
  template: `
    <div class="flex min-h-screen">
      <!-- Brand panel -->
      <div class="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-secondary p-12 text-secondary-foreground lg:flex">
        <img src="/auth/auth-bg.jpg" alt="" class="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div class="relative">
          <a routerLink="/" class="flex items-center gap-2">
            <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <app-icon name="graduation-cap" [size]="22" />
            </span>
            <span class="font-display text-xl font-bold">EduLearn</span>
          </a>
        </div>
        <div class="relative max-w-md">
          <app-icon name="quote" [size]="40" class="text-primary" />
          <p class="mt-4 font-display text-2xl font-semibold leading-snug text-balance">
            EduLearn transformed how our 12,000 employees learn. The platform is intuitive,
            powerful, and built for scale.
          </p>
          <div class="mt-6 flex items-center gap-3">
            <img src="/instructors/instructor-3.jpg" alt="Aisha Patel" class="h-11 w-11 rounded-full object-cover" />
            <div>
              <p class="font-semibold">Aisha Patel</p>
              <p class="text-sm text-secondary-foreground/70">L&D Director, Global Corp</p>
            </div>
          </div>
        </div>
        <div class="relative flex gap-8 text-sm text-secondary-foreground/70">
          <div><span class="block font-display text-2xl font-bold text-secondary-foreground">5M+</span>Learners</div>
          <div><span class="block font-display text-2xl font-bold text-secondary-foreground">12K+</span>Courses</div>
          <div><span class="block font-display text-2xl font-bold text-secondary-foreground">98%</span>Satisfaction</div>
        </div>
      </div>

      <!-- Form panel -->
      <div class="flex w-full flex-col items-center justify-center px-4 py-12 lg:w-1/2">
        <div class="w-full max-w-md">
          <a routerLink="/" class="mb-8 flex items-center gap-2 lg:hidden">
            <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <app-icon name="graduation-cap" [size]="20" />
            </span>
            <span class="font-display text-lg font-bold">EduLearn</span>
          </a>
          <router-outlet />
        </div>
      </div>
    </div>
  `,
})
export class AuthLayoutComponent {}
