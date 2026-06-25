import { Component, computed, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { IconComponent } from "../../../shared/components/icon.component";
import { PageHeaderComponent } from "../../../shared/components/page-header.component";
import { Assignment } from "../../../core/models";

@Component({
  selector: "app-assignments",
  standalone: true,
  imports: [CommonModule, IconComponent, PageHeaderComponent],
  template: `
    <app-page-header title="Assignments" subtitle="Submit your work and track grades across all courses." />

    <div class="mb-6 flex gap-1 rounded-lg border border-border bg-card p-1">
      @for (t of tabs; track t) {
        <button (click)="tab.set(t)" class="flex-1 rounded-md px-4 py-2 text-sm font-medium capitalize transition"
          [class.bg-primary]="tab() === t" [class.text-primary-foreground]="tab() === t" [class.text-muted-foreground]="tab() !== t">{{ t }}</button>
      }
    </div>

    <div class="card divide-y divide-border">
      @for (a of filtered(); track a.id) {
        <div class="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <span class="flex h-11 w-11 items-center justify-center rounded-lg" [class]="tint(a.status)"><app-icon [name]="icon(a.status)" [size]="20" /></span>
          <div class="min-w-0 flex-1">
            <p class="font-medium">{{ a.title }}</p>
            <p class="text-sm text-muted-foreground">{{ a.course }}</p>
          </div>
          <div class="flex items-center gap-4">
            <div class="text-right text-sm">
              <p class="text-muted-foreground">Due {{ a.dueDate }}</p>
              @if (a.grade) { <p class="font-semibold text-success">Grade: {{ a.grade }}</p> }
            </div>
            <span class="badge capitalize" [class]="badge(a.status)">{{ a.status }}</span>
            @if (a.status === 'pending') {
              <button class="btn-primary !py-2 text-sm">Submit</button>
            } @else {
              <button class="btn-outline !py-2 text-sm">View</button>
            }
          </div>
        </div>
      }
      @if (filtered().length === 0) {
        <div class="flex flex-col items-center gap-2 py-12 text-center text-muted-foreground">
          <app-icon name="clipboard-list" [size]="28" /><span>No {{ tab() }} assignments.</span>
        </div>
      }
    </div>
  `,
})
export class AssignmentsComponent {
  tab = signal<"all" | "pending" | "submitted" | "graded">("all");
  tabs = ["all", "pending", "submitted", "graded"] as const;

  assignments: Assignment[] = [
    { id: "a1", title: "Capstone Project: Build a REST API", course: "Full-Stack Web Development", dueDate: "Dec 28, 2025", status: "pending" },
    { id: "a2", title: "Architecture Patterns Essay", course: "Advanced TypeScript & Angular", dueDate: "Dec 20, 2025", status: "submitted" },
    { id: "a3", title: "Data Cleaning Notebook", course: "Machine Learning A-Z", dueDate: "Dec 12, 2025", status: "graded", grade: "92%" },
    { id: "a4", title: "Wireframe Submission", course: "UX/UI Design Masterclass", dueDate: "Dec 5, 2025", status: "graded", grade: "A" },
    { id: "a5", title: "Marketing Campaign Plan", course: "Digital Marketing Strategy", dueDate: "Jan 4, 2026", status: "pending" },
  ];

  filtered = computed(() => {
    const t = this.tab();
    return t === "all" ? this.assignments : this.assignments.filter((a) => a.status === t);
  });

  icon(s: string) {
    return { pending: "clock", submitted: "send", graded: "check-circle" }[s] ?? "clipboard-list";
  }
  tint(s: string) {
    return { pending: "bg-warning/15 text-warning", submitted: "bg-primary/15 text-primary", graded: "bg-success/15 text-success" }[s] ?? "bg-muted";
  }
  badge(s: string) {
    return { pending: "bg-warning/15 text-warning", submitted: "bg-primary/15 text-primary", graded: "bg-success/15 text-success" }[s] ?? "bg-muted";
  }
}
