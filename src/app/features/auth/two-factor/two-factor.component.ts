import { Component, ElementRef, QueryList, ViewChildren, inject } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";
import { AuthService } from "../../../core/services/auth.service";

@Component({
  selector: "app-two-factor",
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <div class="flex flex-col items-center gap-6 text-center">
      <span class="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary"><app-icon name="shield-check" [size]="32" /></span>
      <div>
        <h1 class="font-display text-2xl font-bold tracking-tight">Two-factor authentication</h1>
        <p class="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">Enter the 6-digit code from your authenticator app.</p>
      </div>
      <div class="flex gap-2">
        @for (i of slots; track i) {
          <input
            #digit
            type="text"
            inputmode="numeric"
            maxlength="1"
            (input)="onInput($event, i)"
            (keydown)="onKey($event, i)"
            class="h-14 w-12 rounded-lg border border-input bg-card text-center font-display text-xl font-bold text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        }
      </div>
      <button (click)="verify()" class="btn-primary w-full">Verify &amp; continue</button>
      <p class="text-sm text-muted-foreground">
        Didn't get a code? <button class="font-semibold text-primary hover:underline">Resend</button>
      </p>
      <a routerLink="/auth/login" class="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
        <app-icon name="arrow-left" [size]="16" /> Back to login
      </a>
    </div>
  `,
})
export class TwoFactorComponent {
  private router = inject(Router);
  private auth = inject(AuthService);
  @ViewChildren("digit") inputs!: QueryList<ElementRef<HTMLInputElement>>;
  slots = [0, 1, 2, 3, 4, 5];

  onInput(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, "");
    if (input.value && index < this.slots.length - 1) {
      this.inputs.toArray()[index + 1]?.nativeElement.focus();
    }
  }

  onKey(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;
    if (event.key === "Backspace" && !input.value && index > 0) {
      this.inputs.toArray()[index - 1]?.nativeElement.focus();
    }
  }

  verify() {
    this.auth.loginAs("student");
    this.router.navigateByUrl(this.auth.dashboardRoute());
  }
}
