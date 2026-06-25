import { Component, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";

@Component({
  selector: "app-faq",
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <section class="border-b border-border bg-card">
      <div class="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6 lg:px-8">
        <h1 class="font-display text-3xl font-bold text-balance sm:text-4xl">Frequently asked questions</h1>
        <p class="mt-3 text-muted-foreground">Everything you need to know about the platform and billing.</p>
      </div>
    </section>

    <div class="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="space-y-3">
        @for (faq of faqs; track faq.q; let i = $index) {
          <div class="overflow-hidden rounded-xl border border-border bg-card">
            <button (click)="toggle(i)" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium hover:bg-muted/50">
              <span>{{ faq.q }}</span>
              <app-icon [name]="open() === i ? 'chevron-up' : 'chevron-down'" [size]="18" class="shrink-0 text-muted-foreground" />
            </button>
            @if (open() === i) {
              <p class="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">{{ faq.a }}</p>
            }
          </div>
        }
      </div>

      <div class="mt-10 rounded-2xl border border-border bg-card p-8 text-center">
        <h2 class="font-display text-xl font-bold">Still have questions?</h2>
        <p class="mt-2 text-muted-foreground">Can't find the answer you're looking for? Our team is here to help.</p>
        <a routerLink="/contact" class="btn-primary mt-4">Contact Support</a>
      </div>
    </div>
  `,
})
export class FaqComponent {
  open = signal(0);
  toggle(i: number) {
    this.open.set(this.open() === i ? -1 : i);
  }

  faqs = [
    { q: "How do I enroll in a course?", a: "Browse the catalog, open any course, and click Enroll Now. Free courses start instantly; paid courses go through a quick secure checkout." },
    { q: "Do I get a certificate after completing a course?", a: "Yes. Once you complete all lessons and pass the required assessments, a verifiable certificate is automatically issued to your account and can be downloaded or shared." },
    { q: "What payment methods do you accept?", a: "We accept major credit cards, PayPal, bank transfers, and mobile money including MTN and Airtel Money. Enterprise customers can pay via invoice." },
    { q: "Can I get a refund?", a: "Absolutely. Most courses include a 30-day money-back guarantee. Submit a refund request from your Billing page and we'll process it promptly." },
    { q: "Do courses expire?", a: "No. Once enrolled, you have lifetime access to course materials, including future updates from the instructor." },
    { q: "Is there a plan for organizations and teams?", a: "Yes. Our Enterprise plan includes team management, advanced analytics, SSO, and custom branding. Contact our sales team for a tailored quote." },
    { q: "Can I learn on mobile?", a: "Yes. The platform is fully responsive and works seamlessly across desktop, tablet, and mobile, with offline downloads on Professional and Enterprise plans." },
  ];
}
