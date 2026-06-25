import { Component, inject } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";

@Component({
  selector: "app-verify-email",
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <div class="flex flex-col items-center gap-5 text-center">
      <span class="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary"><app-icon name="mail" [size]="32" /></span>
      <div>
        <h1 class="font-display text-2xl font-bold tracking-tight">Verify your email</h1>
        <p class="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          We've sent a verification link to your inbox. Click the link to activate your account and start learning.
        </p>
      </div>
      <button (click)="proceed()" class="btn-primary w-full">I've verified my email</button>
      <p class="text-sm text-muted-foreground">
        Didn't receive it? <button class="font-semibold text-primary hover:underline">Resend email</button>
      </p>
      <a routerLink="/auth/login" class="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
        <app-icon name="arrow-left" [size]="16" /> Back to login
      </a>
    </div>
  `,
})
export class VerifyEmailComponent {
  private router = inject(Router);
  proceed() {
    this.router.navigate(["/auth/two-factor"]);
  }
}
