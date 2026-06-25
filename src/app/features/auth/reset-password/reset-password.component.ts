import { Component, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";

function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  return group.get("password")?.value === group.get("confirmPassword")?.value ? null : { mismatch: true };
}

@Component({
  selector: "app-reset-password",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, IconComponent],
  template: `
    <div class="flex flex-col gap-6">
      @if (done()) {
        <div class="flex flex-col items-center gap-3 text-center">
          <span class="flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success"><app-icon name="check" [size]="28" /></span>
          <h1 class="font-display text-2xl font-bold">Password reset</h1>
          <p class="text-sm text-muted-foreground">Your password has been updated successfully.</p>
          <a routerLink="/auth/login" class="btn-primary mt-2 w-full">Back to login</a>
        </div>
      } @else {
        <div>
          <h1 class="font-display text-2xl font-bold tracking-tight">Set a new password</h1>
          <p class="mt-1 text-sm text-muted-foreground">Choose a strong password you haven't used before.</p>
        </div>
        <form [formGroup]="form" (ngSubmit)="submit()" class="flex flex-col gap-4">
          <div>
            <label class="label-field">New password</label>
            <input formControlName="password" type="password" class="input-field" placeholder="••••••••" />
            @if (form.get('password')?.invalid && form.get('password')?.touched) {
              <p class="mt-1 text-xs text-destructive">Min 8 characters.</p>
            }
          </div>
          <div>
            <label class="label-field">Confirm password</label>
            <input formControlName="confirmPassword" type="password" class="input-field" placeholder="••••••••" />
            @if (form.errors?.['mismatch'] && form.get('confirmPassword')?.touched) {
              <p class="mt-1 text-xs text-destructive">Passwords don't match.</p>
            }
          </div>
          <button type="submit" class="btn-primary w-full">Reset password</button>
        </form>
      }
    </div>
  `,
})
export class ResetPasswordComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  done = signal(false);

  form = this.fb.group(
    {
      password: ["", [Validators.required, Validators.minLength(8)]],
      confirmPassword: ["", Validators.required],
    },
    { validators: passwordsMatch },
  );

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.done.set(true);
  }
}
