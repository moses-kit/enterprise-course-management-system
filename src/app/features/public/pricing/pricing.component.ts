import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";
import { PRICING_PLANS } from "../../../core/data/mock-data";

@Component({
  selector: "app-pricing",
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <section class="border-b border-border bg-card">
      <div class="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 class="font-display text-3xl font-bold text-balance sm:text-4xl">Simple, transparent pricing</h1>
        <p class="mx-auto mt-3 max-w-xl text-muted-foreground">Choose the plan that fits your learning goals. Upgrade, downgrade, or cancel anytime.</p>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="grid gap-6 lg:grid-cols-3">
        @for (plan of plans; track plan.name) {
          <div
            class="relative flex flex-col rounded-2xl border bg-card p-7 transition"
            [class.border-primary]="plan.highlighted"
            [class.shadow-xl]="plan.highlighted"
            [class.border-border]="!plan.highlighted"
          >
            @if (plan.highlighted) {
              <span class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Most Popular</span>
            }
            <h3 class="font-display text-xl font-bold">{{ plan.name }}</h3>
            <p class="mt-1 text-sm text-muted-foreground">{{ plan.description }}</p>
            <div class="mt-5 flex items-baseline gap-1">
              @if (plan.period === 'custom') {
                <span class="font-display text-4xl font-bold">Custom</span>
              } @else {
                <span class="font-display text-4xl font-bold">\${{ plan.price }}</span>
                <span class="text-muted-foreground">/{{ plan.period }}</span>
              }
            </div>
            <a routerLink="/auth/register" class="mt-6 w-full" [class.btn-primary]="plan.highlighted" [class.btn-outline]="!plan.highlighted">{{ plan.cta }}</a>
            <ul class="mt-6 space-y-3 border-t border-border pt-6">
              @for (f of plan.features; track f) {
                <li class="flex items-start gap-2 text-sm">
                  <app-icon name="check-circle" [size]="18" class="mt-0.5 shrink-0 text-success" />
                  <span>{{ f }}</span>
                </li>
              }
            </ul>
          </div>
        }
      </div>

      <div class="mt-12 rounded-2xl border border-border bg-secondary p-8 text-center text-secondary-foreground">
        <h2 class="font-display text-2xl font-bold">Need a custom solution for your organization?</h2>
        <p class="mx-auto mt-2 max-w-xl text-secondary-foreground/80">Get volume discounts, dedicated support, and advanced admin controls for teams of any size.</p>
        <a routerLink="/contact" class="btn-primary mt-5">Talk to Sales</a>
      </div>
    </section>
  `,
})
export class PricingComponent {
  plans = PRICING_PLANS;
}
