import { Component, computed, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";
import { DataService } from "../../../core/services/data.service";

@Component({
  selector: "app-checkout",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, IconComponent],
  template: `
    @if (course(); as c) {
      <!-- Stepper -->
      <div class="mb-8 flex items-center justify-center gap-2 sm:gap-4">
        @for (s of steps; track s.n) {
          <div class="flex items-center gap-2 sm:gap-4">
            <div class="flex items-center gap-2">
              <span
                class="flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold"
                [class]="step() >= s.n ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'"
              >
                @if (step() > s.n) { <app-icon name="check" [size]="16" /> } @else { {{ s.n }} }
              </span>
              <span class="hidden text-sm font-medium sm:block" [class.text-muted-foreground]="step() < s.n">{{ s.label }}</span>
            </div>
            @if (!$last) { <span class="h-px w-6 bg-border sm:w-10"></span> }
          </div>
        }
      </div>

      @if (step() < 4) {
        <div class="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            @switch (step()) {
              @case (1) {
                <div class="card p-6">
                  <h2 class="font-display text-lg font-bold">Review your course</h2>
                  <div class="mt-4 flex gap-4">
                    <img [src]="c.thumbnail" [alt]="c.title" class="h-24 w-36 rounded-lg object-cover" />
                    <div>
                      <h3 class="font-semibold">{{ c.title }}</h3>
                      <p class="text-sm text-muted-foreground">{{ c.instructor.name }}</p>
                      <div class="mt-2 flex gap-3 text-xs text-muted-foreground">
                        <span class="flex items-center gap-1"><app-icon name="clock" [size]="14" />{{ c.duration }}</span>
                        <span class="flex items-center gap-1"><app-icon name="play-circle" [size]="14" />{{ c.lessonCount }} lessons</span>
                      </div>
                    </div>
                  </div>
                </div>
              }
              @case (2) {
                <div class="card p-6">
                  <h2 class="font-display text-lg font-bold">Billing details</h2>
                  <div class="mt-4 grid gap-4 sm:grid-cols-2">
                    <div><label class="label-field">Full name</label><input class="input-field" value="Alex Morgan" /></div>
                    <div><label class="label-field">Email</label><input class="input-field" value="alex.morgan@edulearn.io" /></div>
                    <div><label class="label-field">Country</label><input class="input-field" value="United States" /></div>
                    <div><label class="label-field">Phone</label><input class="input-field" value="+1 555 0142" /></div>
                  </div>
                </div>
              }
              @case (3) {
                <div class="card p-6">
                  <h2 class="font-display text-lg font-bold">Payment method</h2>
                  <div class="mt-4 space-y-2">
                    @for (m of methods; track m.id) {
                      <button
                        (click)="method.set(m.id)"
                        class="flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm transition"
                        [class.border-primary]="method() === m.id"
                        [class.border-border]="method() !== m.id"
                      >
                        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-foreground"><app-icon [name]="m.icon" [size]="18" /></span>
                        <span class="font-medium">{{ m.label }}</span>
                        <span class="ml-auto flex h-5 w-5 items-center justify-center rounded-full border" [class]="method() === m.id ? 'border-primary bg-primary text-primary-foreground' : 'border-border'">
                          @if (method() === m.id) { <app-icon name="check" [size]="12" /> }
                        </span>
                      </button>
                    }
                  </div>
                  @if (method() === 'card') {
                    <div class="mt-4 grid gap-4 sm:grid-cols-2">
                      <div class="sm:col-span-2"><label class="label-field">Card number</label><input class="input-field" placeholder="1234 5678 9012 3456" /></div>
                      <div><label class="label-field">Expiry</label><input class="input-field" placeholder="MM / YY" /></div>
                      <div><label class="label-field">CVC</label><input class="input-field" placeholder="123" /></div>
                    </div>
                  }
                </div>
              }
            }

            <div class="mt-6 flex justify-between">
              @if (step() > 1) {
                <button (click)="step.set(step() - 1)" class="btn-outline"><app-icon name="arrow-left" [size]="16" /> Back</button>
              } @else { <a [routerLink]="['/courses', c.slug]" class="btn-outline">Cancel</a> }
              <button (click)="next()" class="btn-primary">{{ step() === 3 ? 'Pay $' + total() : 'Continue' }} <app-icon name="arrow-right" [size]="16" /></button>
            </div>
          </div>

          <!-- Summary -->
          <aside class="h-fit card p-6">
            <h2 class="font-semibold">Order summary</h2>
            <div class="mt-4 space-y-2 text-sm">
              <div class="flex justify-between"><span class="text-muted-foreground">Course price</span><span>\${{ c.price }}</span></div>
              @if (couponApplied()) {
                <div class="flex justify-between text-success"><span>Coupon (LEARN20)</span><span>-\${{ discount() }}</span></div>
              }
              <div class="flex justify-between"><span class="text-muted-foreground">Tax (8%)</span><span>\${{ tax() }}</span></div>
              <div class="flex justify-between border-t border-border pt-2 font-semibold"><span>Total</span><span>\${{ total() }}</span></div>
            </div>
            <div class="mt-4 flex gap-2">
              <input [(ngModel)]="coupon" placeholder="Coupon code" class="input-field" />
              <button (click)="applyCoupon()" class="btn-outline shrink-0">Apply</button>
            </div>
            <p class="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground"><app-icon name="lock" [size]="14" /> Secure 256-bit SSL encrypted payment</p>
          </aside>
        </div>
      } @else {
        <!-- Success -->
        <div class="mx-auto flex max-w-md flex-col items-center gap-4 py-12 text-center">
          <span class="flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success"><app-icon name="check" [size]="34" /></span>
          <h1 class="font-display text-2xl font-bold">Enrollment successful!</h1>
          <p class="text-muted-foreground">You now have full access to <span class="font-medium text-foreground">{{ c.title }}</span>. Start learning right away.</p>
          <div class="flex gap-3">
            <a [routerLink]="['/student/courses', c.slug, 'learn']" class="btn-primary">Start learning</a>
            <a routerLink="/student/courses" class="btn-outline">My courses</a>
          </div>
        </div>
      }
    } @else {
      <p class="text-muted-foreground">Course not found.</p>
    }
  `,
})
export class CheckoutComponent {
  private route = inject(ActivatedRoute);
  private data = inject(DataService);

  step = signal(1);
  method = signal("card");
  coupon = "";
  couponApplied = signal(false);

  steps = [
    { n: 1, label: "Review" },
    { n: 2, label: "Details" },
    { n: 3, label: "Payment" },
  ];

  methods = [
    { id: "card", label: "Credit / Debit Card", icon: "credit-card" },
    { id: "paypal", label: "PayPal", icon: "wallet" },
    { id: "mtn", label: "MTN Mobile Money", icon: "smartphone" },
    { id: "airtel", label: "Airtel Money", icon: "smartphone" },
    { id: "bank", label: "Bank Transfer", icon: "building" },
  ];

  course = computed(() => {
    const slug = this.route.snapshot.paramMap.get("slug") ?? "";
    return this.data.getCourseBySlug(slug);
  });

  discount = computed(() => (this.couponApplied() ? Math.round((this.course()?.price ?? 0) * 0.2 * 100) / 100 : 0));
  tax = computed(() => {
    const base = (this.course()?.price ?? 0) - this.discount();
    return Math.round(base * 0.08 * 100) / 100;
  });
  total = computed(() => {
    const base = (this.course()?.price ?? 0) - this.discount();
    return Math.round((base + this.tax()) * 100) / 100;
  });

  applyCoupon() {
    if (this.coupon.trim().toUpperCase() === "LEARN20") this.couponApplied.set(true);
  }

  next() {
    this.step.set(this.step() + 1);
  }
}
