import { Component, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";

@Component({
  selector: "app-forgot-password",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, IconComponent],
  template: `
    <div class="flex flex-col gap-6">
      @if (sent()) {
        <div class="flex flex-col items-center gap-3 text-center">
          <span class="flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary"><app-icon name="mail" [size]="28" /></span>
          <h1 class="font-display text-2xl font-bold">Check your email</h1>
          <p class="text-sm text-muted-foreground">We've sent a password reset link to <span class="font-medium text-foreground">{{ form.value.email }}</span>.</p>
          <a routerLink="/auth/reset-password" class="btn-primary mt-2 w-full">Continue</a>
          <a routerLink="/auth/login" class="text-sm font-medium text-primary hover:underline">Back to login</a>
        </div>
      } @else {
        <div>
          <h1 class="font-display text-2xl font-bold tracking-tight">Forgot password?</h1>
          <p class="mt-1 text-sm text-muted-foreground">Enter your email and we'll send you a reset link.</p>
        </div>
        <form [formGroup]="form" (ngSubmit)="submit()" class="flex flex-col gap-4">
          <div>
            <label class="label-field">Email</label>
            <input formControlName="email" type="email" class="input-field" placeholder="you@example.com" />
            @if (form.get('email')?.invalid && form.get('email')?.touched) {
              <p class="mt-1 text-xs text-destructive">Enter a valid email.</p>
            }
          </div>
          <button type="submit" class="btn-primary w-full">Send reset link</button>
        </form>
        <a routerLink="/auth/login" class="flex items-center justify-center gap-1.5 text-sm font-medium text-primary hover:underline">
          <app-icon name="arrow-left" [size]="16" /> Back to login
        </a>
      }
    </div>
  `,
})
export class ForgotPasswordComponent {
  private fb = inject(FormBuilder);
  sent = signal(false);
  form = this.fb.group({ email: ["", [Validators.required, Validators.email]] });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sent.set(true);
  }
}
