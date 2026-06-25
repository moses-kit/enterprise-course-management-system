import { Component, computed, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { IconComponent } from "../../../shared/components/icon.component";
import { PageHeaderComponent } from "../../../shared/components/page-header.component";

interface CalEvent {
  day: number;
  title: string;
  time: string;
  type: "live" | "deadline" | "exam";
}

@Component({
  selector: "app-calendar",
  standalone: true,
  imports: [CommonModule, IconComponent, PageHeaderComponent],
  template: `
    <app-page-header title="Calendar" subtitle="Live sessions, deadlines, and exams at a glance." />
    <div class="grid gap-6 lg:grid-cols-3">
      <div class="card p-5 lg:col-span-2">
        <div class="mb-4 flex items-center justify-between">
          <h2 class="font-display text-lg font-bold">February 2026</h2>
          <div class="flex gap-1">
            <button class="flex h-8 w-8 items-center justify-center rounded-lg border hover:bg-muted"><app-icon name="chevron-left" [size]="16" /></button>
            <button class="flex h-8 w-8 items-center justify-center rounded-lg border hover:bg-muted"><app-icon name="chevron-right" [size]="16" /></button>
          </div>
        </div>
        <div class="grid grid-cols-7 gap-1 text-center text-xs font-medium text-muted-foreground">
          @for (d of weekdays; track d) { <div class="py-2">{{ d }}</div> }
        </div>
        <div class="grid grid-cols-7 gap-1">
          @for (blank of blanks(); track blank) { <div></div> }
          @for (day of days; track day) {
            <div class="relative aspect-square rounded-lg border p-1.5 text-sm transition hover:bg-muted/50"
              [class.border-primary]="day === 12" [class.bg-primary]="day === 12" [class.text-primary-foreground]="day === 12">
              {{ day }}
              @if (eventDays.has(day)) {
                <span class="absolute bottom-1.5 left-1.5 h-1.5 w-1.5 rounded-full" [class.bg-primary]="day !== 12" [class.bg-primary-foreground]="day === 12"></span>
              }
            </div>
          }
        </div>
      </div>
      <div class="card p-5">
        <h2 class="mb-4 font-display text-lg font-bold">Upcoming</h2>
        <div class="space-y-3">
          @for (e of events; track e.title) {
            <div class="flex gap-3 rounded-lg border p-3">
              <div class="flex h-11 w-11 flex-col items-center justify-center rounded-lg" [class]="dot(e.type)">
                <span class="text-xs font-medium uppercase">Feb</span>
                <span class="font-display text-sm font-bold leading-none">{{ e.day }}</span>
              </div>
              <div class="min-w-0">
                <p class="truncate font-medium">{{ e.title }}</p>
                <p class="text-xs text-muted-foreground">{{ e.time }}</p>
                <span class="badge mt-1 capitalize" [class]="badge(e.type)">{{ e.type }}</span>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class CalendarComponent {
  weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  days = Array.from({ length: 28 }, (_, i) => i + 1);
  blanks = signal(Array.from({ length: 0 }));
  firstDayOffset = 0;

  events: CalEvent[] = [
    { day: 12, title: "Live: Advanced Angular Patterns", time: "2:00 PM - 3:30 PM", type: "live" },
    { day: 15, title: "Assignment: REST API Project", time: "Due 11:59 PM", type: "deadline" },
    { day: 18, title: "Live Q&A with Sarah Chen", time: "5:00 PM - 6:00 PM", type: "live" },
    { day: 22, title: "Final Exam: TypeScript", time: "10:00 AM - 12:00 PM", type: "exam" },
  ];

  eventDays = new Set(this.events.map((e) => e.day));

  dot(type: string) {
    return { live: "bg-primary/15 text-primary", deadline: "bg-warning/15 text-warning", exam: "bg-destructive/15 text-destructive" }[type] ?? "bg-muted";
  }
  badge(type: string) {
    return { live: "bg-primary/15 text-primary", deadline: "bg-warning/15 text-warning", exam: "bg-destructive/15 text-destructive" }[type] ?? "bg-muted";
  }
}
