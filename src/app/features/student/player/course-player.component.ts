import { Component, computed, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { IconComponent } from "../../../shared/components/icon.component";
import { DataService } from "../../../core/services/data.service";

@Component({
  selector: "app-course-player",
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    @if (course(); as c) {
      <div class="-mx-4 -my-6 flex flex-col sm:-mx-6 lg:-mx-8">
        <!-- Top bar -->
        <div class="flex items-center gap-3 border-b border-border bg-card px-4 py-3 sm:px-6">
          <a routerLink="/student/courses" class="btn-ghost h-9 w-9 !p-0"><app-icon name="arrow-left" [size]="18" /></a>
          <div class="min-w-0">
            <p class="truncate font-semibold">{{ c.title }}</p>
            <p class="text-xs text-muted-foreground">{{ activeLesson()?.title }}</p>
          </div>
          <div class="ml-auto flex items-center gap-2">
            <div class="hidden items-center gap-2 sm:flex">
              <div class="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                <div class="h-full rounded-full bg-primary" [style.width.%]="progress()"></div>
              </div>
              <span class="text-xs font-medium text-muted-foreground">{{ progress() }}%</span>
            </div>
          </div>
        </div>

        <div class="grid lg:grid-cols-[1fr_360px]">
          <!-- Main -->
          <div class="flex flex-col">
            <div class="relative flex aspect-video items-center justify-center bg-black">
              <img [src]="c.thumbnail" [alt]="c.title" class="absolute inset-0 h-full w-full object-cover opacity-40" />
              <button class="relative flex h-16 w-16 items-center justify-center rounded-full bg-background/90 text-primary transition hover:scale-105">
                <app-icon name="play" [size]="28" />
              </button>
            </div>

            <!-- Tabs -->
            <div class="border-b border-border px-4 sm:px-6">
              <div class="flex gap-1 overflow-x-auto">
                @for (t of tabs; track t) {
                  <button
                    (click)="tab.set(t)"
                    class="whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium capitalize transition"
                    [class.border-primary]="tab() === t"
                    [class.text-primary]="tab() === t"
                    [class.border-transparent]="tab() !== t"
                    [class.text-muted-foreground]="tab() !== t"
                  >{{ t }}</button>
                }
              </div>
            </div>

            <div class="p-4 sm:p-6">
              @switch (tab()) {
                @case ('overview') {
                  <h2 class="font-display text-lg font-bold">{{ activeLesson()?.title }}</h2>
                  <p class="mt-2 leading-relaxed text-muted-foreground">{{ c.description }}</p>
                }
                @case ('notes') {
                  <div class="space-y-3">
                    <textarea rows="4" class="input-field resize-none" placeholder="Add a note at the current timestamp..."></textarea>
                    <button class="btn-primary"><app-icon name="plus" [size]="16" /> Save note</button>
                    <div class="rounded-lg border border-border p-3 text-sm">
                      <p class="text-xs font-medium text-primary">04:32</p>
                      <p class="mt-1 text-muted-foreground">Remember to review the architecture diagram before the quiz.</p>
                    </div>
                  </div>
                }
                @case ('resources') {
                  <ul class="space-y-2">
                    @for (r of resources; track r.name) {
                      <li class="flex items-center justify-between rounded-lg border border-border p-3 text-sm">
                        <span class="flex items-center gap-2"><app-icon name="file-text" [size]="16" class="text-muted-foreground" />{{ r.name }}</span>
                        <button class="text-primary hover:underline"><app-icon name="download" [size]="16" /></button>
                      </li>
                    }
                  </ul>
                }
                @case ('discussion') {
                  <div class="space-y-4">
                    @for (d of discussion; track d.name) {
                      <div class="flex gap-3">
                        <img [src]="d.avatar" [alt]="d.name" class="h-9 w-9 rounded-full object-cover" />
                        <div>
                          <p class="text-sm font-medium">{{ d.name }} <span class="ml-1 text-xs text-muted-foreground">{{ d.time }}</span></p>
                          <p class="text-sm text-muted-foreground">{{ d.text }}</p>
                        </div>
                      </div>
                    }
                  </div>
                }
              }
            </div>
          </div>

          <!-- Curriculum sidebar -->
          <aside class="border-t border-border lg:border-l lg:border-t-0">
            <div class="border-b border-border px-4 py-3 font-semibold">Course content</div>
            <div class="max-h-[70vh] overflow-y-auto">
              @for (m of c.modules; track m.id) {
                <div>
                  <p class="bg-muted/50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{{ m.title }}</p>
                  @for (l of m.lessons; track l.id) {
                    <button
                      (click)="selectLesson(l.id)"
                      class="flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition hover:bg-muted/50"
                      [class.bg-muted]="activeId() === l.id"
                    >
                      <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border" [class]="l.completed ? 'border-success bg-success text-success-foreground' : 'border-border text-muted-foreground'">
                        <app-icon [name]="l.completed ? 'check' : lessonIcon(l.type)" [size]="12" />
                      </span>
                      <span class="min-w-0 flex-1">
                        <span class="block truncate" [class.font-medium]="activeId() === l.id" [class.text-primary]="activeId() === l.id">{{ l.title }}</span>
                        <span class="text-xs text-muted-foreground">{{ l.duration }}</span>
                      </span>
                    </button>
                  }
                </div>
              }
            </div>
          </aside>
        </div>
      </div>
    } @else {
      <p class="text-muted-foreground">Course not found.</p>
    }
  `,
})
export class CoursePlayerComponent {
  private route = inject(ActivatedRoute);
  private data = inject(DataService);

  tabs = ["overview", "notes", "resources", "discussion"];
  tab = signal("overview");
  activeId = signal<string>("");

  course = computed(() => {
    const slug = this.route.snapshot.paramMap.get("slug") ?? "";
    const c = this.data.getCourseBySlug(slug);
    if (c && !this.activeId()) {
      this.activeId.set(c.modules[0]?.lessons[0]?.id ?? "");
    }
    return c;
  });

  activeLesson = computed(() => {
    const c = this.course();
    if (!c) return undefined;
    for (const m of c.modules) {
      const l = m.lessons.find((x) => x.id === this.activeId());
      if (l) return l;
    }
    return c.modules[0]?.lessons[0];
  });

  progress = computed(() => {
    const c = this.course();
    if (!c) return 0;
    const all = c.modules.flatMap((m) => m.lessons);
    const done = all.filter((l) => l.completed).length;
    return Math.round((done / all.length) * 100);
  });

  selectLesson(id: string) {
    this.activeId.set(id);
  }

  lessonIcon(type: string) {
    return { video: "play", quiz: "file-check", reading: "file-text", assignment: "clipboard-list" }[type] ?? "play";
  }

  resources = [
    { name: "Lesson slides.pdf" },
    { name: "Source code.zip" },
    { name: "Cheat sheet.pdf" },
  ];

  discussion = [
    { name: "Emily Roberts", avatar: "/students/student-1.png", time: "2h ago", text: "Great explanation of the architecture patterns!" },
    { name: "James Wilson", avatar: "/students/student-2.png", time: "5h ago", text: "Could someone clarify the difference covered at 12:30?" },
  ];
}
