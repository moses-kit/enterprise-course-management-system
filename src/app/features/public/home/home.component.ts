import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";
import { CourseCardComponent } from "../../../shared/components/course-card.component";
import { COURSES, CATEGORIES, INSTRUCTORS } from "../../../core/data/mock-data";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent, CourseCardComponent],
  template: `
    <!-- Hero -->
    <section class="relative overflow-hidden border-b border-border bg-card">
      <div class="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24 lg:px-8">
        <div class="flex flex-col gap-6">
          <span class="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <app-icon name="zap" [size]="14" /> Over 12,000 courses to explore
          </span>
          <h1 class="text-balance text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Learn without limits, grow without boundaries
          </h1>
          <p class="text-pretty text-lg leading-relaxed text-muted-foreground">
            Build in-demand skills with world-class instructors. Start learning today with hands-on courses, projects, and certificates that move your career forward.
          </p>
          <form class="flex w-full max-w-md items-center gap-2 rounded-xl border border-border bg-background p-2">
            <app-icon name="search" [size]="20" class="ml-2 text-muted-foreground" />
            <input
              type="text"
              placeholder="What do you want to learn?"
              class="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <a routerLink="/courses" class="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90">Search</a>
          </form>
          <div class="flex flex-wrap items-center gap-6 pt-2">
            <div><div class="text-2xl font-bold text-foreground">50M+</div><div class="text-sm text-muted-foreground">Learners</div></div>
            <div><div class="text-2xl font-bold text-foreground">12K+</div><div class="text-sm text-muted-foreground">Courses</div></div>
            <div><div class="text-2xl font-bold text-foreground">4.8/5</div><div class="text-sm text-muted-foreground">Avg. rating</div></div>
          </div>
        </div>
        <div class="relative">
          <img src="/hero-learning.png" alt="Students learning online" class="w-full rounded-2xl object-cover shadow-xl" />
          <div class="absolute -bottom-4 -left-4 hidden items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-lg sm:flex">
            <div class="flex h-10 w-10 items-center justify-center rounded-full bg-success/15 text-success"><app-icon name="award" [size]="20" /></div>
            <div><div class="text-sm font-semibold text-foreground">Certificate earned</div><div class="text-xs text-muted-foreground">Just now</div></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="mb-8 flex items-end justify-between">
        <div>
          <h2 class="text-2xl font-bold text-foreground sm:text-3xl">Top categories</h2>
          <p class="mt-1 text-muted-foreground">Explore our most popular fields of study</p>
        </div>
        <a routerLink="/courses" class="hidden items-center gap-1 text-sm font-semibold text-primary hover:underline sm:flex">View all <app-icon name="arrow-right" [size]="16" /></a>
      </div>
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <a
          *ngFor="let cat of categories"
          routerLink="/courses"
          [queryParams]="{ category: cat.name }"
          class="group flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition hover:border-primary hover:shadow-md"
        >
          <span class="flex h-11 w-11 items-center justify-center rounded-lg text-primary" [style.background-color]="cat.color + '20'" [style.color]="cat.color">
            <app-icon [name]="cat.icon" [size]="22" />
          </span>
          <div>
            <div class="font-semibold text-foreground group-hover:text-primary">{{ cat.name }}</div>
            <div class="text-sm text-muted-foreground">{{ cat.courseCount | number }} courses</div>
          </div>
        </a>
      </div>
    </section>

    <!-- Featured Courses -->
    <section class="border-y border-border bg-card">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div class="mb-8 flex items-end justify-between">
          <div>
            <h2 class="text-2xl font-bold text-foreground sm:text-3xl">Featured courses</h2>
            <p class="mt-1 text-muted-foreground">Hand-picked courses to get you started</p>
          </div>
          <a routerLink="/courses" class="hidden items-center gap-1 text-sm font-semibold text-primary hover:underline sm:flex">Browse all <app-icon name="arrow-right" [size]="16" /></a>
        </div>
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <app-course-card *ngFor="let course of featured" [course]="course" />
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="mb-10 text-center">
        <h2 class="text-2xl font-bold text-foreground sm:text-3xl">How EduLearn works</h2>
        <p class="mx-auto mt-2 max-w-2xl text-muted-foreground">Start your learning journey in three simple steps</p>
      </div>
      <div class="grid gap-8 md:grid-cols-3">
        <div *ngFor="let step of steps; let i = index" class="flex flex-col items-center gap-3 text-center">
          <div class="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary"><app-icon [name]="step.icon" [size]="26" /></div>
          <div class="text-sm font-semibold text-primary">Step {{ i + 1 }}</div>
          <h3 class="text-lg font-semibold text-foreground">{{ step.title }}</h3>
          <p class="text-sm leading-relaxed text-muted-foreground">{{ step.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Instructors -->
    <section class="border-y border-border bg-card">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div class="mb-8 text-center">
          <h2 class="text-2xl font-bold text-foreground sm:text-3xl">Learn from the best</h2>
          <p class="mx-auto mt-2 max-w-2xl text-muted-foreground">Industry experts who are passionate about teaching</p>
        </div>
        <div class="grid grid-cols-2 gap-6 lg:grid-cols-4">
          <div *ngFor="let ins of instructors" class="flex flex-col items-center gap-3 rounded-xl border border-border bg-background p-6 text-center">
            <img [src]="ins.avatar" [alt]="ins.name" class="h-20 w-20 rounded-full object-cover" />
            <div>
              <div class="font-semibold text-foreground">{{ ins.name }}</div>
              <div class="text-sm text-muted-foreground">{{ ins.title }}</div>
            </div>
            <div class="flex items-center gap-1 text-sm text-foreground"><app-icon name="star" [size]="14" class="text-warning" /> {{ ins.rating }} • {{ ins.studentCount | number }} students</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="flex flex-col items-center gap-6 rounded-2xl bg-primary px-6 py-14 text-center text-primary-foreground">
        <h2 class="text-balance text-3xl font-bold sm:text-4xl">Ready to start learning?</h2>
        <p class="max-w-2xl text-lg opacity-90">Join millions of learners and take the next step in your career today.</p>
        <div class="flex flex-wrap items-center justify-center gap-3">
          <a routerLink="/auth/register" class="rounded-lg bg-background px-6 py-3 font-semibold text-foreground transition hover:opacity-90">Get started free</a>
          <a routerLink="/courses" class="rounded-lg border border-primary-foreground/30 px-6 py-3 font-semibold text-primary-foreground transition hover:bg-primary-foreground/10">Browse courses</a>
        </div>
      </div>
    </section>
  `,
})
export class HomeComponent {
  categories = CATEGORIES;
  featured = COURSES.slice(0, 4);
  instructors = INSTRUCTORS;
  steps = [
    { icon: "search", title: "Find your course", desc: "Browse thousands of courses across every topic and skill level to find your perfect match." },
    { icon: "play-circle", title: "Learn at your pace", desc: "Watch lessons, complete projects, and take quizzes whenever and wherever works for you." },
    { icon: "award", title: "Earn a certificate", desc: "Complete your course and earn a verifiable certificate to showcase your new skills." },
  ];
}
