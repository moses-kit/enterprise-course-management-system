import { Component, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { IconComponent } from "../../../shared/components/icon.component";
import { PageHeaderComponent } from "../../../shared/components/page-header.component";
import { Quiz } from "../../../core/models";

@Component({
  selector: "app-quizzes",
  standalone: true,
  imports: [CommonModule, IconComponent, PageHeaderComponent],
  template: `
    @if (active()) {
      <!-- Quiz taking view -->
      <div class="mx-auto max-w-2xl">
        <div class="card p-6">
          <div class="mb-4 flex items-center justify-between">
            <h2 class="font-display text-lg font-bold">{{ active()!.title }}</h2>
            <span class="flex items-center gap-1.5 text-sm text-muted-foreground"><app-icon name="clock" [size]="16" /> 09:42</span>
          </div>
          <div class="mb-4 h-1.5 overflow-hidden rounded-full bg-muted">
            <div class="h-full rounded-full bg-primary" style="width: 40%"></div>
          </div>
          <p class="text-sm text-muted-foreground">Question 2 of 5</p>
          <h3 class="mt-3 font-semibold">Which pattern best decouples object creation from its usage?</h3>
          <div class="mt-4 space-y-2">
            @for (opt of options; track opt; let i = $index) {
              <button (click)="selected.set(i)" class="flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm transition"
                [class.border-primary]="selected() === i" [class.border-border]="selected() !== i">
                <span class="flex h-6 w-6 items-center justify-center rounded-full border text-xs font-medium" [class]="selected() === i ? 'border-primary bg-primary text-primary-foreground' : 'border-border'">{{ letters[i] }}</span>
                {{ opt }}
              </button>
            }
          </div>
          <div class="mt-6 flex justify-between">
            <button (click)="active.set(null)" class="btn-outline">Exit quiz</button>
            <button class="btn-primary">Next question <app-icon name="arrow-right" [size]="16" /></button>
          </div>
        </div>
      </div>
    } @else {
      <app-page-header title="Quizzes" subtitle="Test your knowledge and review past attempts." />
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        @for (q of quizzes; track q.id) {
          <div class="card flex flex-col gap-3 p-5">
            <div class="flex items-center justify-between">
              <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary"><app-icon name="file-check" [size]="20" /></span>
              <span class="badge capitalize" [class]="badge(q.status)">{{ q.status }}</span>
            </div>
            <div>
              <p class="font-semibold leading-snug">{{ q.title }}</p>
              <p class="text-sm text-muted-foreground">{{ q.course }}</p>
            </div>
            <div class="flex gap-4 text-xs text-muted-foreground">
              <span class="flex items-center gap-1"><app-icon name="list" [size]="14" />{{ q.questions }} questions</span>
              <span class="flex items-center gap-1"><app-icon name="clock" [size]="14" />{{ q.duration }}</span>
            </div>
            @if (q.status === 'completed') {
              <div class="rounded-lg bg-success/10 px-3 py-2 text-sm font-medium text-success">Score: {{ q.score }}%</div>
              <button class="btn-outline !py-2 text-sm">Review answers</button>
            } @else if (q.status === 'available') {
              <button (click)="active.set(q)" class="btn-primary !py-2 text-sm">Start quiz</button>
            } @else {
              <button disabled class="btn-outline !py-2 text-sm"><app-icon name="lock" [size]="14" /> Locked</button>
            }
          </div>
        }
      </div>
    }
  `,
})
export class QuizzesComponent {
  active = signal<Quiz | null>(null);
  selected = signal<number | null>(null);
  letters = ["A", "B", "C", "D"];
  options = ["Singleton Pattern", "Factory Pattern", "Observer Pattern", "Adapter Pattern"];

  quizzes: Quiz[] = [
    { id: "q1", title: "Module 2: Architecture Quiz", course: "Advanced TypeScript & Angular", questions: 5, duration: "10 min", status: "available" },
    { id: "q2", title: "JavaScript Fundamentals", course: "Full-Stack Web Development", questions: 12, duration: "20 min", status: "completed", score: 88 },
    { id: "q3", title: "Python Basics Assessment", course: "Machine Learning A-Z", questions: 10, duration: "15 min", status: "completed", score: 95 },
    { id: "q4", title: "Design Principles", course: "UX/UI Design Masterclass", questions: 8, duration: "12 min", status: "available" },
    { id: "q5", title: "Advanced Deployment", course: "AWS Solutions Architect", questions: 15, duration: "25 min", status: "locked" },
    { id: "q6", title: "SEO Strategy", course: "Digital Marketing Strategy", questions: 10, duration: "18 min", status: "available" },
  ];

  badge(s: string) {
    return { available: "bg-primary/15 text-primary", completed: "bg-success/15 text-success", locked: "bg-muted text-muted-foreground" }[s] ?? "bg-muted";
  }
}
