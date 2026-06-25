import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { IconComponent } from "./icon.component";
import { StarRatingComponent } from "./star-rating.component";
import { Course } from "../../core/models";

@Component({
  selector: "app-course-card",
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent, StarRatingComponent],
  template: `
    <a
      [routerLink]="['/courses', course.slug]"
      class="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-lg hover:-translate-y-0.5"
    >
      <div class="relative aspect-video overflow-hidden bg-muted">
        <img
          [src]="course.thumbnail"
          [alt]="course.title"
          class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          *ngIf="course.bestseller"
          class="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground"
          >Bestseller</span
        >
        <span
          class="absolute right-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur"
          >{{ course.level }}</span
        >
      </div>
      <div class="flex flex-1 flex-col gap-3 p-4">
        <div class="flex items-center gap-2 text-xs text-muted-foreground">
          <app-icon name="folder" [size]="14" />
          <span>{{ course.category }}</span>
        </div>
        <h3 class="line-clamp-2 font-semibold leading-snug text-foreground group-hover:text-primary">
          {{ course.title }}
        </h3>
        <div class="flex items-center gap-2 text-sm text-muted-foreground">
          <img [src]="course.instructor.avatar" [alt]="course.instructor.name" class="h-6 w-6 rounded-full object-cover" />
          <span>{{ course.instructor.name }}</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-sm font-semibold text-foreground">{{ course.rating }}</span>
          <app-star-rating [rating]="course.rating" [size]="14" />
          <span class="text-xs text-muted-foreground">({{ course.reviewCount | number }})</span>
        </div>
        <div class="mt-auto flex items-center justify-between border-t border-border pt-3">
          <div class="flex items-center gap-3 text-xs text-muted-foreground">
            <span class="flex items-center gap-1"><app-icon name="clock" [size]="14" />{{ course.duration }}</span>
            <span class="flex items-center gap-1"><app-icon name="play-circle" [size]="14" />{{ course.lessonCount }}</span>
          </div>
          <div class="flex items-baseline gap-1.5">
            <span *ngIf="course.originalPrice" class="text-xs text-muted-foreground line-through"
              >\${{ course.originalPrice }}</span
            >
            <span class="font-bold text-foreground">{{ course.price === 0 ? 'Free' : '$' + course.price }}</span>
          </div>
        </div>
      </div>
    </a>
  `,
})
export class CourseCardComponent {
  @Input({ required: true }) course!: Course;
}
