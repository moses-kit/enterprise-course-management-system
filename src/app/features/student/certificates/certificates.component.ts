import { Component, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { IconComponent } from "../../../shared/components/icon.component";
import { PageHeaderComponent } from "../../../shared/components/page-header.component";
import { Certificate } from "../../../core/models";

@Component({
  selector: "app-certificates",
  standalone: true,
  imports: [CommonModule, IconComponent, PageHeaderComponent],
  template: `
    @if (active()) {
      <div class="mx-auto max-w-3xl">
        <button (click)="active.set(null)" class="btn-outline mb-4 !py-2 text-sm"><app-icon name="arrow-left" [size]="16" /> Back to certificates</button>
        <div class="overflow-hidden rounded-2xl border-4 border-primary/20 bg-card shadow-lg">
          <div class="border-b bg-primary/5 p-8 text-center">
            <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground"><app-icon name="award" [size]="28" /></span>
            <p class="mt-3 font-display text-sm font-semibold uppercase tracking-widest text-primary">Certificate of Completion</p>
          </div>
          <div class="p-8 text-center">
            <p class="text-sm text-muted-foreground">This certifies that</p>
            <p class="mt-2 font-display text-3xl font-bold">{{ active()!.studentName }}</p>
            <p class="mt-4 text-sm text-muted-foreground">has successfully completed</p>
            <p class="mt-2 font-display text-xl font-semibold text-primary">{{ active()!.courseTitle }}</p>
            <div class="mt-8 flex items-center justify-between border-t pt-6 text-left">
              <div>
                <p class="text-xs text-muted-foreground">Issued</p>
                <p class="font-medium">{{ active()!.issuedDate }}</p>
              </div>
              <div class="text-right">
                <p class="text-xs text-muted-foreground">Credential ID</p>
                <p class="font-mono text-sm font-medium">{{ active()!.credentialId }}</p>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-4 flex justify-center gap-3">
          <button class="btn-primary"><app-icon name="download" [size]="16" /> Download PDF</button>
          <button class="btn-outline"><app-icon name="linkedin" [size]="16" /> Share on LinkedIn</button>
        </div>
      </div>
    } @else {
      <app-page-header title="Certificates" subtitle="Your earned credentials and achievements." />
      @if (certificates.length) {
        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          @for (c of certificates; track c.id) {
            <div class="card overflow-hidden">
              <div class="flex items-center justify-center bg-primary/10 py-8">
                <span class="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground"><app-icon name="award" [size]="32" /></span>
              </div>
              <div class="p-5">
                <p class="font-semibold leading-snug">{{ c.courseTitle }}</p>
                <p class="mt-1 text-sm text-muted-foreground">Issued {{ c.issuedDate }}</p>
                <p class="mt-1 font-mono text-xs text-muted-foreground">{{ c.credentialId }}</p>
                <button (click)="active.set(c)" class="btn-outline mt-4 w-full !py-2 text-sm">View certificate</button>
              </div>
            </div>
          }
        </div>
      } @else {
        <div class="card flex flex-col items-center gap-3 p-12 text-center">
          <app-icon name="award" [size]="40" class="text-muted-foreground" />
          <p class="font-medium">No certificates yet</p>
          <p class="text-sm text-muted-foreground">Complete a course to earn your first certificate.</p>
        </div>
      }
    }
  `,
})
export class CertificatesComponent {
  active = signal<Certificate | null>(null);

  certificates: Certificate[] = [
    { id: "c1", courseTitle: "Machine Learning A-Z: Hands-On Python", studentName: "Alex Morgan", issuedDate: "Nov 28, 2025", credentialId: "EDU-ML-2025-8842" },
    { id: "c2", courseTitle: "Digital Marketing Strategy 2026", studentName: "Alex Morgan", issuedDate: "Oct 14, 2025", credentialId: "EDU-DM-2025-6310" },
    { id: "c3", courseTitle: "UX/UI Design Masterclass", studentName: "Alex Morgan", issuedDate: "Aug 02, 2025", credentialId: "EDU-UX-2025-4127" },
  ];
}
