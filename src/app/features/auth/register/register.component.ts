import { Component, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";
import { AuthService } from "../../../core/services/auth.service";

function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const pw = group.get("password")?.value;
  const confirm = group.get("confirmPassword")?.value;
  return pw === confirm ? null : { mismatch: true };
}

@Component({
  selector: "app-register",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, IconComponent],
  template: `
    <div class="flex flex-col gap-6">
      <div>
        <h1 class="font-display text-2xl font-bold tracking-tight">Create your account</h1>
        <p class="mt-1 text-sm text-muted-foreground">Join millions of learners worldwide. It's free to start.</p>
      </div>

      <form [formGroup]="form" (ngSubmit)="submit()" class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="label-field">First name</label>
          <input formControlName="firstName" class="input-field" placeholder="Alex" />
          @if (invalid('firstName')) { <p class="mt-1 text-xs text-destructive">Required.</p> }
        </div>
        <div>
          <label class="label-field">Last name</label>
          <input formControlName="lastName" class="input-field" placeholder="Morgan" />
          @if (invalid('lastName')) { <p class="mt-1 text-xs text-destructive">Required.</p> }
        </div>
        <div class="sm:col-span-2">
          <label class="label-field">Email</label>
          <input formControlName="email" type="email" class="input-field" placeholder="you@example.com" />
          @if (invalid('email')) { <p class="mt-1 text-xs text-destructive">Enter a valid email.</p> }
        </div>
        <div class="sm:col-span-2">
          <label class="label-field">Phone</label>
          <input formControlName="phone" class="input-field" placeholder="+1 555 000 0000" />
        </div>
        <div>
          <label class="label-field">Password</label>
          <input formControlName="password" type="password" class="input-field" placeholder="••••••••" />
          @if (invalid('password')) { <p class="mt-1 text-xs text-destructive">Min 8 characters.</p> }
        </div>
        <div>
          <label class="label-field">Confirm password</label>
          <input formControlName="confirmPassword" type="password" class="input-field" placeholder="••••••••" />
          @if (form.errors?.['mismatch'] && form.get('confirmPassword')?.touched) {
            <p class="mt-1 text-xs text-destructive">Passwords don't match.</p>
          }
        </div>
        <label class="flex items-start gap-2 text-sm text-muted-foreground sm:col-span-2">
          <input formControlName="terms" type="checkbox" class="mt-0.5 h-4 w-4 rounded border-input text-primary" />
          I agree to the <a class="text-primary hover:underline">Terms</a> and <a class="text-primary hover:underline">Privacy Policy</a>.
        </label>
        <button type="submit" class="btn-primary sm:col-span-2">Create account</button>
      </form>

      <p class="text-center text-sm text-muted-foreground">
        Already have an account? <a routerLink="/auth/login" class="font-semibold text-primary hover:underline">Log in</a>
      </p>
    </div>
  `,
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group(
    {
      firstName: ["", Validators.required],
      lastName: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      phone: [""],
      password: ["", [Validators.required, Validators.minLength(8)]],
      confirmPassword: ["", Validators.required],
      terms: [false, Validators.requiredTrue],
    },
    { validators: passwordsMatch },
  );

  invalid(field: string) {
    const c = this.form.get(field);
    return !!c && c.invalid && c.touched;
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.router.navigate(["/auth/verify-email"]);
  }
}
