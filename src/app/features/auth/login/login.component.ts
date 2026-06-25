import { Component, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";
import { AuthService } from "../../../core/services/auth.service";
import { UserRole } from "../../../core/models";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, IconComponent],
  template: `
    <div class="flex flex-col gap-6">
      <div>
        <h1 class="font-display text-2xl font-bold tracking-tight">Welcome back</h1>
        <p class="mt-1 text-sm text-muted-foreground">Log in to continue your learning journey.</p>
      </div>

      <form [formGroup]="form" (ngSubmit)="submit()" class="flex flex-col gap-4">
        <div>
          <label class="label-field">Email</label>
          <input formControlName="email" type="email" class="input-field" placeholder="you@example.com" />
          @if (invalid('email')) { <p class="mt-1 text-xs text-destructive">Enter a valid email.</p> }
        </div>
        <div>
          <div class="flex items-center justify-between">
            <label class="label-field">Password</label>
            <a routerLink="/auth/forgot-password" class="text-xs font-medium text-primary hover:underline">Forgot password?</a>
          </div>
          <div class="relative">
            <input formControlName="password" [type]="show() ? 'text' : 'password'" class="input-field pr-10" placeholder="••••••••" />
            <button type="button" (click)="show.set(!show())" class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <app-icon [name]="show() ? 'eye-off' : 'eye'" [size]="18" />
            </button>
          </div>
          @if (invalid('password')) { <p class="mt-1 text-xs text-destructive">Password is required.</p> }
        </div>
        <label class="flex items-center gap-2 text-sm text-muted-foreground">
          <input formControlName="remember" type="checkbox" class="h-4 w-4 rounded border-input text-primary" /> Remember me
        </label>
        <button type="submit" class="btn-primary w-full">Log in</button>
      </form>

      <div class="flex items-center gap-3 text-xs text-muted-foreground">
        <span class="h-px flex-1 bg-border"></span>OR CONTINUE WITH<span class="h-px flex-1 bg-border"></span>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <button class="btn-outline"><app-icon name="globe" [size]="16" /> Google</button>
        <button class="btn-outline"><app-icon name="github" [size]="16" /> GitHub</button>
      </div>

      <!-- Demo role switcher -->
      <div class="rounded-xl border border-dashed border-border bg-muted/40 p-4">
        <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Explore a demo portal</p>
        <div class="grid grid-cols-2 gap-2">
          @for (role of roles; track role.value) {
            <button (click)="loginAs(role.value)" class="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium transition hover:border-primary hover:text-primary">
              <app-icon [name]="role.icon" [size]="16" /> {{ role.label }}
            </button>
          }
        </div>
      </div>

      <p class="text-center text-sm text-muted-foreground">
        Don't have an account? <a routerLink="/auth/register" class="font-semibold text-primary hover:underline">Sign up</a>
      </p>
    </div>
  `,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  show = signal(false);

  form = this.fb.group({
    email: ["alex.morgan@edulearn.io", [Validators.required, Validators.email]],
    password: ["password", Validators.required],
    remember: [true],
  });

  roles: { label: string; value: UserRole; icon: string }[] = [
    { label: "Student", value: "student", icon: "graduation-cap" },
    { label: "Instructor", value: "instructor", icon: "book-open" },
    { label: "Admin", value: "admin", icon: "shield" },
    { label: "Super Admin", value: "super-admin", icon: "shield-check" },
  ];

  invalid(field: string) {
    const c = this.form.get(field);
    return !!c && c.invalid && c.touched;
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.auth.login(this.form.value.email!, this.form.value.password!);
    this.router.navigateByUrl(this.auth.dashboardRoute());
  }

  loginAs(role: UserRole) {
    this.auth.loginAs(role);
    this.router.navigateByUrl(this.auth.dashboardRoute());
  }
}
