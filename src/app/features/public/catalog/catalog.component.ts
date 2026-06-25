import { Component, computed, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { IconComponent } from "../../../shared/components/icon.component";
import { CourseCardComponent } from "../../../shared/components/course-card.component";
import { COURSES, CATEGORIES } from "../../../core/data/mock-data";

@Component({
  selector: "app-catalog",
  standalone: true,
  imports: [CommonModule, FormsModule, IconComponent, CourseCardComponent],
  template: `
    <div class="border-b border-border bg-card">
      <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 class="text-3xl font-bold text-foreground">Browse courses</h1>
        <p class="mt-2 text-muted-foreground">Explore {{ allCourses.length }} courses and find your next skill</p>
      </div>
    </div>

    <div class="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
      <!-- Filters -->
      <aside class="space-y-6">
        <div class="rounded-xl border border-border bg-card p-5">
          <h3 class="mb-3 font-semibold text-foreground">Category</h3>
          <div class="space-y-1">
            <button
              (click)="setCategory('')"
              class="block w-full rounded-lg px-3 py-2 text-left text-sm transition"
              [class.bg-primary]="selectedCategory() === ''"
              [class.text-primary-foreground]="selectedCategory() === ''"
              [class.text-muted-foreground]="selectedCategory() !== ''"
            >All categories</button>
            <button
              *ngFor="let cat of categories"
              (click)="setCategory(cat.name)"
              class="block w-full rounded-lg px-3 py-2 text-left text-sm transition hover:bg-muted"
              [class.bg-primary]="selectedCategory() === cat.name"
              [class.text-primary-foreground]="selectedCategory() === cat.name"
              [class.text-muted-foreground]="selectedCategory() !== cat.name"
            >{{ cat.name }}</button>
          </div>
        </div>
        <div class="rounded-xl border border-border bg-card p-5">
          <h3 class="mb-3 font-semibold text-foreground">Level</h3>
          <div class="space-y-1">
            <button
              *ngFor="let lvl of levels"
              (click)="setLevel(lvl)"
              class="block w-full rounded-lg px-3 py-2 text-left text-sm transition hover:bg-muted"
              [class.bg-primary]="selectedLevel() === lvl"
              [class.text-primary-foreground]="selectedLevel() === lvl"
              [class.text-muted-foreground]="selectedLevel() !== lvl"
            >{{ lvl || 'All levels' }}</button>
          </div>
        </div>
      </aside>

      <!-- Results -->
      <div>
        <div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex flex-1 items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
            <app-icon name="search" [size]="18" class="text-muted-foreground" />
            <input [(ngModel)]="query" type="text" placeholder="Search courses..." class="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground" />
          </div>
          <select [(ngModel)]="sortBy" class="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none">
            <option value="popular">Most popular</option>
            <option value="rating">Highest rated</option>
            <option value="priceLow">Price: low to high</option>
            <option value="priceHigh">Price: high to low</option>
          </select>
        </div>
        <p class="mb-4 text-sm text-muted-foreground">{{ filtered().length }} results</p>
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <app-course-card *ngFor="let course of filtered()" [course]="course" />
        </div>
        <div *ngIf="filtered().length === 0" class="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center">
          <app-icon name="search" [size]="32" class="text-muted-foreground" />
          <p class="text-muted-foreground">No courses match your filters.</p>
        </div>
      </div>
    </div>
  `,
})
export class CatalogComponent {
  allCourses = COURSES;
  categories = CATEGORIES;
  levels = ["", "Beginner", "Intermediate", "Advanced"];

  query = "";
  sortBy = "popular";
  selectedCategory = signal("");
  selectedLevel = signal("");
  private querySig = signal("");
  private sortSig = signal("popular");

  setCategory(c: string) { this.selectedCategory.set(c); }
  setLevel(l: string) { this.selectedLevel.set(l); }

  filtered = computed(() => {
    let result = [...this.allCourses];
    const cat = this.selectedCategory();
    const lvl = this.selectedLevel();
    if (cat) result = result.filter((c) => c.category === cat);
    if (lvl) result = result.filter((c) => c.level === lvl);
    return result;
  });
}
