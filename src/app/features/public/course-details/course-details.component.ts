import { Component, computed, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";
import { StarRatingComponent } from "../../../shared/components/star-rating.component";
import { CourseCardComponent } from "../../../shared/components/course-card.component";
import { DataService } from "../../../core/services/data.service";

@Component({
  selector: "app-course-details",
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent, StarRatingComponent, CourseCardComponent],
  template: `
    @if (course(); as c) {
      <!-- Hero -->
      <section class="border-b border-border bg-secondary text-secondary-foreground">
        <div class="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
          <div class="flex flex-col gap-4">
            <nav class="flex items-center gap-2 text-sm text-secondary-foreground/60">
              <a routerLink="/" class="hover:text-secondary-foreground">Home</a>
              <app-icon name="chevron-right" [size]="14" />
              <a routerLink="/courses" class="hover:text-secondary-foreground">Courses</a>
              <app-icon name="chevron-right" [size]="14" />
              <span>{{ c.category }}</span>
            </nav>
            <h1 class="font-display text-3xl font-bold leading-tight text-balance sm:text-4xl">{{ c.title }}</h1>
            <p class="text-lg text-secondary-foreground/80">{{ c.subtitle }}</p>
            <div class="flex flex-wrap items-center gap-4 text-sm">
              @if (c.bestseller) {
                <span class="rounded-full bg-warning px-2.5 py-1 text-xs font-semibold text-warning-foreground">Bestseller</span>
              }
              <span class="flex items-center gap-1.5">
                <span class="font-semibold text-warning">{{ c.rating }}</span>
                <app-star-rating [rating]="c.rating" [size]="15" />
                <span class="text-secondary-foreground/60">({{ c.reviewCount | number }} ratings)</span>
              </span>
              <span class="flex items-center gap-1.5"><app-icon name="users" [size]="15" />{{ c.studentCount | number }} students</span>
            </div>
            <div class="flex items-center gap-3">
              <img [src]="c.instructor.avatar" [alt]="c.instructor.name" class="h-10 w-10 rounded-full object-cover" />
              <div class="text-sm">
                <p class="text-secondary-foreground/60">Created by</p>
                <p class="font-semibold">{{ c.instructor.name }}</p>
              </div>
            </div>
            <div class="flex flex-wrap gap-4 text-sm text-secondary-foreground/70">
              <span class="flex items-center gap-1.5"><app-icon name="clock" [size]="15" />{{ c.duration }}</span>
              <span class="flex items-center gap-1.5"><app-icon name="play-circle" [size]="15" />{{ c.lessonCount }} lessons</span>
              <span class="flex items-center gap-1.5"><app-icon name="globe" [size]="15" />{{ c.language }}</span>
              <span class="flex items-center gap-1.5"><app-icon name="refresh-cw" [size]="15" />Updated {{ c.updatedAt }}</span>
            </div>
          </div>

          <!-- Purchase card -->
          <aside class="lg:row-span-2">
            <div class="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xl">
              <div class="relative aspect-video bg-muted">
                <img [src]="c.thumbnail" [alt]="c.title" class="h-full w-full object-cover" />
                <span class="absolute inset-0 flex items-center justify-center bg-black/30">
                  <span class="flex h-14 w-14 items-center justify-center rounded-full bg-background/90 text-primary">
                    <app-icon name="play" [size]="24" />
                  </span>
                </span>
              </div>
              <div class="flex flex-col gap-4 p-5">
                <div class="flex items-baseline gap-2">
                  <span class="font-display text-3xl font-bold">{{ c.price === 0 ? 'Free' : '$' + c.price }}</span>
                  @if (c.originalPrice) {
                    <span class="text-lg text-muted-foreground line-through">\${{ c.originalPrice }}</span>
                    <span class="ml-auto rounded-md bg-destructive/10 px-2 py-1 text-xs font-semibold text-destructive">{{ discount() }}% off</span>
                  }
                </div>
                <a [routerLink]="['/student/checkout', c.slug]" class="btn-primary w-full">Enroll Now</a>
                <button class="btn-outline w-full"><app-icon name="heart" [size]="16" /> Add to Wishlist</button>
                <p class="text-center text-xs text-muted-foreground">30-Day Money-Back Guarantee</p>
                <ul class="space-y-2 border-t border-border pt-4 text-sm">
                  <li class="flex items-center gap-2"><app-icon name="video" [size]="16" class="text-muted-foreground" />{{ c.duration }} on-demand video</li>
                  <li class="flex items-center gap-2"><app-icon name="file-text" [size]="16" class="text-muted-foreground" />Downloadable resources</li>
                  <li class="flex items-center gap-2"><app-icon name="smartphone" [size]="16" class="text-muted-foreground" />Access on mobile & TV</li>
                  <li class="flex items-center gap-2"><app-icon name="award" [size]="16" class="text-muted-foreground" />Certificate of completion</li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div class="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div class="flex flex-col gap-10">
          <!-- Outcomes -->
          <section class="rounded-xl border border-border bg-card p-6">
            <h2 class="mb-4 font-display text-xl font-bold">What you'll learn</h2>
            <div class="grid gap-3 sm:grid-cols-2">
              @for (o of c.outcomes; track o) {
                <div class="flex items-start gap-2 text-sm">
                  <app-icon name="check" [size]="18" class="mt-0.5 shrink-0 text-success" />
                  <span>{{ o }}</span>
                </div>
              }
            </div>
          </section>

          <!-- Curriculum -->
          <section>
            <div class="mb-4 flex items-end justify-between">
              <h2 class="font-display text-xl font-bold">Course content</h2>
              <span class="text-sm text-muted-foreground">{{ c.modules.length }} modules • {{ c.lessonCount }} lessons</span>
            </div>
            <div class="space-y-3">
              @for (m of c.modules; track m.id; let i = $index) {
                <div class="overflow-hidden rounded-xl border border-border bg-card">
                  <button (click)="toggle(i)" class="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-muted/50">
                    <span class="flex items-center gap-3 font-semibold">
                      <app-icon [name]="openModule() === i ? 'chevron-up' : 'chevron-down'" [size]="18" class="text-muted-foreground" />
                      {{ m.title }}
                    </span>
                    <span class="text-sm text-muted-foreground">{{ m.lessons.length }} lessons</span>
                  </button>
                  @if (openModule() === i) {
                    <ul class="divide-y divide-border border-t border-border">
                      @for (l of m.lessons; track l.id) {
                        <li class="flex items-center justify-between px-5 py-3 text-sm">
                          <span class="flex items-center gap-3">
                            <app-icon [name]="lessonIcon(l.type)" [size]="16" class="text-muted-foreground" />
                            {{ l.title }}
                            @if (l.preview) { <span class="text-xs font-medium text-primary">Preview</span> }
                          </span>
                          <span class="text-muted-foreground">{{ l.duration }}</span>
                        </li>
                      }
                    </ul>
                  }
                </div>
              }
            </div>
          </section>

          <!-- Requirements -->
          <section class="rounded-xl border border-border bg-card p-6">
            <h2 class="mb-4 font-display text-xl font-bold">Requirements</h2>
            <ul class="space-y-2">
              @for (r of c.requirements; track r) {
                <li class="flex items-start gap-2 text-sm text-muted-foreground">
                  <app-icon name="check-circle" [size]="16" class="mt-0.5 shrink-0 text-primary" />{{ r }}
                </li>
              }
            </ul>
          </section>

          <!-- Description -->
          <section>
            <h2 class="mb-3 font-display text-xl font-bold">Description</h2>
            <p class="leading-relaxed text-muted-foreground">{{ c.description }}</p>
          </section>

          <!-- Instructor -->
          <section class="rounded-xl border border-border bg-card p-6">
            <h2 class="mb-4 font-display text-xl font-bold">Your instructor</h2>
            <div class="flex flex-col gap-4 sm:flex-row">
              <img [src]="c.instructor.avatar" [alt]="c.instructor.name" class="h-20 w-20 rounded-full object-cover" />
              <div>
                <p class="font-semibold text-foreground">{{ c.instructor.name }}</p>
                <p class="text-sm text-muted-foreground">{{ c.instructor.title }}</p>
                <div class="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span class="flex items-center gap-1"><app-icon name="star" [size]="15" class="text-warning" />{{ c.instructor.rating }} rating</span>
                  <span class="flex items-center gap-1"><app-icon name="users" [size]="15" />{{ c.instructor.studentCount | number }} students</span>
                  <span class="flex items-center gap-1"><app-icon name="book-open" [size]="15" />{{ c.instructor.courseCount }} courses</span>
                </div>
                <p class="mt-3 text-sm leading-relaxed text-muted-foreground">{{ c.instructor.bio }}</p>
              </div>
            </div>
          </section>

          <!-- Reviews -->
          <section>
            <h2 class="mb-4 font-display text-xl font-bold">Student reviews</h2>
            <div class="space-y-4">
              @for (rev of c.reviews; track rev.id) {
                <div class="rounded-xl border border-border bg-card p-5">
                  <div class="flex items-center gap-3">
                    <img [src]="rev.avatar" [alt]="rev.studentName" class="h-10 w-10 rounded-full object-cover" />
                    <div>
                      <p class="font-semibold text-foreground">{{ rev.studentName }}</p>
                      <div class="flex items-center gap-2">
                        <app-star-rating [rating]="rev.rating" [size]="13" />
                        <span class="text-xs text-muted-foreground">{{ rev.date }}</span>
                      </div>
                    </div>
                  </div>
                  <p class="mt-3 text-sm leading-relaxed text-muted-foreground">{{ rev.comment }}</p>
                </div>
              }
            </div>
          </section>
        </div>
        <div></div>
      </div>

      <!-- Related -->
      @if (related().length) {
        <section class="border-t border-border bg-card">
          <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <h2 class="mb-6 font-display text-2xl font-bold">Related courses</h2>
            <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              @for (r of related(); track r.id) {
                <app-course-card [course]="r" />
              }
            </div>
          </div>
        </section>
      }
    } @else {
      <div class="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-24 text-center">
        <app-icon name="search" [size]="40" class="text-muted-foreground" />
        <h1 class="font-display text-2xl font-bold">Course not found</h1>
        <a routerLink="/courses" class="btn-primary">Browse all courses</a>
      </div>
    }
  `,
})
export class CourseDetailsComponent {
  private route = inject(ActivatedRoute);
  private data = inject(DataService);

  openModule = signal(0);
  toggle(i: number) {
    this.openModule.set(this.openModule() === i ? -1 : i);
  }

  course = computed(() => {
    const slug = this.route.snapshot.paramMap.get("slug") ?? "";
    return this.data.getCourseBySlug(slug);
  });

  related = computed(() => {
    const c = this.course();
    return c ? this.data.getRelatedCourses(c) : [];
  });

  discount() {
    const c = this.course();
    if (!c?.originalPrice) return 0;
    return Math.round((1 - c.price / c.originalPrice) * 100);
  }

  lessonIcon(type: string) {
    return { video: "play-circle", quiz: "file-check", reading: "file-text", assignment: "clipboard-list" }[type] ?? "play-circle";
  }
}
