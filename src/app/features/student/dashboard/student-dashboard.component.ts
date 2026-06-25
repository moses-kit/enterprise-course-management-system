import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";
import { StatCardComponent } from "../../../shared/components/stat-card.component";
import { MiniChartComponent } from "../../../shared/components/mini-chart.component";
import { DataService } from "../../../core/services/data.service";
import { AuthService } from "../../../core/services/auth.service";

@Component({
  selector: "app-student-dashboard",
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent, StatCardComponent, MiniChartComponent],
  template: `
    <div class="mb-6">
      <h1 class="font-display text-2xl font-bold tracking-tight">Welcome back, {{ auth.currentUser()?.firstName }}</h1>
      <p class="mt-1 text-sm text-muted-foreground">You're making great progress. Keep it up!</p>
    </div>

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <app-stat-card label="Courses Enrolled" value="6" icon="book-open" trend="+2" tint="bg-primary/15 text-primary" />
      <app-stat-card label="Courses Completed" value="2" icon="check-circle" trend="+1" tint="bg-success/15 text-success" />
      <app-stat-card label="Certificates Earned" value="2" icon="award" tint="bg-warning/15 text-warning" />
      <app-stat-card label="Hours Learned" value="124" icon="clock" trend="+12%" tint="bg-accent/15 text-accent" />
    </div>

    <div class="mt-6 grid gap-6 lg:grid-cols-3">
      <!-- Continue learning -->
      <div class="lg:col-span-2">
        <div class="card p-5">
          <div class="mb-4 flex items-center justify-between">
            <h2 class="font-semibold">Continue learning</h2>
            <a routerLink="/student/courses" class="text-sm font-medium text-primary hover:underline">View all</a>
          </div>
          <div class="space-y-4">
            @for (ec of inProgress; track ec.course.id) {
              <a [routerLink]="['/student/courses', ec.course.slug, 'learn']" class="flex items-center gap-4 rounded-xl border border-border p-3 transition hover:border-primary">
                <img [src]="ec.course.thumbnail" [alt]="ec.course.title" class="h-16 w-24 shrink-0 rounded-lg object-cover" />
                <div class="min-w-0 flex-1">
                  <p class="truncate font-medium">{{ ec.course.title }}</p>
                  <p class="text-xs text-muted-foreground">{{ ec.course.instructor.name }} • Last accessed {{ ec.lastAccessed }}</p>
                  <div class="mt-2 flex items-center gap-2">
                    <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <div class="h-full rounded-full bg-primary" [style.width.%]="ec.progress"></div>
                    </div>
                    <span class="text-xs font-medium text-muted-foreground">{{ ec.progress }}%</span>
                  </div>
                </div>
                <span class="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary"><app-icon name="play" [size]="16" /></span>
              </a>
            }
          </div>
        </div>

        <div class="card mt-6 p-5">
          <h2 class="mb-4 font-semibold">Learning activity</h2>
          <app-mini-chart type="bar" [data]="activity" [labels]="weekLabels" />
        </div>
      </div>

      <!-- Side column -->
      <div class="space-y-6">
        <div class="card p-5">
          <h2 class="mb-4 font-semibold">Weekly goal</h2>
          <div class="flex items-center gap-4">
            <div class="relative h-20 w-20">
              <svg viewBox="0 0 36 36" class="h-20 w-20 -rotate-90">
                <circle cx="18" cy="18" r="16" fill="none" stroke="hsl(var(--muted))" stroke-width="3" />
                <circle cx="18" cy="18" r="16" fill="none" stroke="hsl(var(--primary))" stroke-width="3" stroke-dasharray="100" stroke-dashoffset="28" stroke-linecap="round" />
              </svg>
              <span class="absolute inset-0 flex items-center justify-center font-display text-lg font-bold">72%</span>
            </div>
            <div class="text-sm">
              <p class="font-medium">7.2 / 10 hours</p>
              <p class="text-muted-foreground">2.8 hours to reach your weekly goal</p>
            </div>
          </div>
        </div>

        <div class="card p-5">
          <div class="mb-4 flex items-center justify-between">
            <h2 class="font-semibold">Upcoming deadlines</h2>
          </div>
          <div class="space-y-3">
            @for (d of deadlines; track d.title) {
              <div class="flex items-start gap-3">
                <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" [class]="d.tint"><app-icon [name]="d.icon" [size]="16" /></span>
                <div class="min-w-0">
                  <p class="truncate text-sm font-medium">{{ d.title }}</p>
                  <p class="text-xs text-muted-foreground">{{ d.due }}</p>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class StudentDashboardComponent {
  private data = inject(DataService);
  auth = inject(AuthService);

  inProgress = this.data.getEnrolledCourses().filter((e) => !e.completed).slice(0, 3);
  activity = [2, 3.5, 1.5, 4, 2.5, 5, 3];
  weekLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  deadlines = [
    { title: "Capstone Assignment", due: "Due in 3 days", icon: "clipboard-list", tint: "bg-destructive/15 text-destructive" },
    { title: "Module 2 Quiz", due: "Due in 5 days", icon: "file-check", tint: "bg-warning/15 text-warning" },
    { title: "Live Q&A Session", due: "Dec 28, 3:00 PM", icon: "calendar", tint: "bg-primary/15 text-primary" },
  ];
}
