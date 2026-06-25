import { Component, computed, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";
import { PageHeaderComponent } from "../../../shared/components/page-header.component";
import { CourseCardComponent } from "../../../shared/components/course-card.component";
import { DataService } from "../../../core/services/data.service";

@Component({
  selector: "app-my-courses",
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent, PageHeaderComponent, CourseCardComponent],
  template: `
    <app-page-header title="My Courses" subtitle="Track your progress and continue where you left off." />

    <div class="mb-6 flex gap-1 rounded-lg border border-border bg-card p-1">
      @for (t of tabs; track t.id) {
        <button
          (click)="tab.set(t.id)"
          class="flex-1 rounded-md px-4 py-2 text-sm font-medium transition"
          [class.bg-primary]="tab() === t.id"
          [class.text-primary-foreground]="tab() === t.id"
          [class.text-muted-foreground]="tab() !== t.id"
        >{{ t.label }} <span class="ml-1 opacity-70">({{ t.count }})</span></button>
      }
    </div>

    @if (tab() === 'wishlist') {
      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        @for (c of wishlist; track c.id) {
          <app-course-card [course]="c" />
        }
      </div>
    } @else {
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        @for (ec of visible(); track ec.course.id) {
          <div class="card flex flex-col overflow-hidden">
            <div class="relative aspect-video bg-muted">
              <img [src]="ec.course.thumbnail" [alt]="ec.course.title" class="h-full w-full object-cover" />
              @if (ec.completed) {
                <span class="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-success px-2.5 py-1 text-xs font-semibold text-success-foreground"><app-icon name="check" [size]="12" /> Completed</span>
              }
            </div>
            <div class="flex flex-1 flex-col gap-3 p-4">
              <p class="text-xs text-muted-foreground">{{ ec.course.category }}</p>
              <h3 class="line-clamp-2 font-semibold leading-snug">{{ ec.course.title }}</h3>
              <div class="flex items-center gap-2">
                <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div class="h-full rounded-full" [class]="ec.completed ? 'bg-success' : 'bg-primary'" [style.width.%]="ec.progress"></div>
                </div>
                <span class="text-xs font-medium text-muted-foreground">{{ ec.progress }}%</span>
              </div>
              <div class="mt-auto flex gap-2 pt-2">
                <a [routerLink]="['/student/courses', ec.course.slug, 'learn']" class="btn-primary flex-1 !py-2 text-sm">
                  {{ ec.completed ? 'Review' : 'Continue' }}
                </a>
                @if (ec.completed) {
                  <a routerLink="/student/certificates" class="btn-outline !px-3 !py-2"><app-icon name="award" [size]="16" /></a>
                }
              </div>
            </div>
          </div>
        }
      </div>
      @if (visible().length === 0) {
        <div class="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center">
          <app-icon name="book-open" [size]="32" class="text-muted-foreground" />
          <p class="text-muted-foreground">No courses here yet.</p>
        </div>
      }
    }
  `,
})
export class MyCoursesComponent {
  private data = inject(DataService);
  enrolled = this.data.getEnrolledCourses();
  wishlist = this.data.getWishlist();
  tab = signal<"active" | "completed" | "wishlist">("active");

  tabs = [
    { id: "active" as const, label: "Active", count: this.enrolled.filter((e) => !e.completed).length },
    { id: "completed" as const, label: "Completed", count: this.enrolled.filter((e) => e.completed).length },
    { id: "wishlist" as const, label: "Wishlist", count: this.wishlist.length },
  ];

  visible = computed(() => {
    const t = this.tab();
    if (t === "completed") return this.enrolled.filter((e) => e.completed);
    if (t === "active") return this.enrolled.filter((e) => !e.completed);
    return [];
  });
}
