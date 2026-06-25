import { Component, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { IconComponent } from "../../../shared/components/icon.component";

@Component({
  selector: "app-contact",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IconComponent],
  template: `
    <section class="border-b border-border bg-card">
      <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 class="font-display text-3xl font-bold text-balance sm:text-4xl">Get in touch</h1>
        <p class="mt-2 text-muted-foreground">Have a question? We'd love to hear from you. Our team will respond within 24 hours.</p>
      </div>
    </section>

    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
      <!-- Form -->
      <div class="rounded-2xl border border-border bg-card p-6 sm:p-8">
        @if (submitted()) {
          <div class="flex flex-col items-center gap-3 py-12 text-center">
            <span class="flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success"><app-icon name="check" [size]="28" /></span>
            <h2 class="font-display text-xl font-bold">Message sent!</h2>
            <p class="text-muted-foreground">Thanks for reaching out. We'll be in touch shortly.</p>
            <button (click)="submitted.set(false)" class="btn-outline mt-2">Send another</button>
          </div>
        } @else {
          <form [formGroup]="form" (ngSubmit)="submit()" class="grid gap-5 sm:grid-cols-2">
            <div>
              <label class="label-field">Name</label>
              <input formControlName="name" class="input-field" placeholder="Your full name" />
              @if (invalid('name')) { <p class="mt-1 text-xs text-destructive">Name is required.</p> }
            </div>
            <div>
              <label class="label-field">Email</label>
              <input formControlName="email" type="email" class="input-field" placeholder="you@example.com" />
              @if (invalid('email')) { <p class="mt-1 text-xs text-destructive">Valid email is required.</p> }
            </div>
            <div>
              <label class="label-field">Phone</label>
              <input formControlName="phone" class="input-field" placeholder="+1 555 000 0000" />
            </div>
            <div>
              <label class="label-field">Subject</label>
              <input formControlName="subject" class="input-field" placeholder="How can we help?" />
            </div>
            <div class="sm:col-span-2">
              <label class="label-field">Message</label>
              <textarea formControlName="message" rows="5" class="input-field resize-none" placeholder="Tell us more..."></textarea>
              @if (invalid('message')) { <p class="mt-1 text-xs text-destructive">Message is required.</p> }
            </div>
            <div class="sm:col-span-2">
              <button type="submit" class="btn-primary"><app-icon name="send" [size]="16" /> Send Message</button>
            </div>
          </form>
        }
      </div>

      <!-- Info -->
      <aside class="space-y-4">
        @for (item of info; track item.label) {
          <div class="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><app-icon [name]="item.icon" [size]="20" /></span>
            <div>
              <p class="text-sm font-semibold">{{ item.label }}</p>
              <p class="text-sm text-muted-foreground">{{ item.value }}</p>
            </div>
          </div>
        }
        <div class="overflow-hidden rounded-xl border border-border bg-muted">
          <div class="flex h-48 items-center justify-center text-muted-foreground">
            <div class="flex flex-col items-center gap-2"><app-icon name="map-pin" [size]="28" /><span class="text-sm">San Francisco, CA</span></div>
          </div>
        </div>
      </aside>
    </div>
  `,
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  submitted = signal(false);

  form = this.fb.group({
    name: ["", Validators.required],
    email: ["", [Validators.required, Validators.email]],
    phone: [""],
    subject: [""],
    message: ["", Validators.required],
  });

  invalid(field: string) {
    const c = this.form.get(field);
    return !!c && c.invalid && c.touched;
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.set(true);
    this.form.reset();
  }

  info = [
    { icon: "mail", label: "Email", value: "support@edulearn.io" },
    { icon: "phone", label: "Phone", value: "+1 (555) 010-2030" },
    { icon: "life-buoy", label: "Support hours", value: "Mon–Fri, 9am–6pm PT" },
    { icon: "map-pin", label: "Office", value: "548 Market St, San Francisco" },
  ];
}
