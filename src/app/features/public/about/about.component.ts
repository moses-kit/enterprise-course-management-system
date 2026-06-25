import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { IconComponent } from "../../../shared/components/icon.component";
import { INSTRUCTORS } from "../../../core/data/mock-data";

@Component({
  selector: "app-about",
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <section class="border-b border-border bg-secondary text-secondary-foreground">
      <div class="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 class="font-display text-3xl font-bold text-balance sm:text-5xl">Empowering learners everywhere</h1>
        <p class="mx-auto mt-4 max-w-2xl text-lg text-secondary-foreground/80">
          EduLearn is on a mission to make high-quality education accessible to everyone, everywhere — from individuals to the world's largest organizations.
        </p>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        @for (stat of stats; track stat.label) {
          <div class="rounded-xl border border-border bg-card p-6 text-center">
            <p class="font-display text-3xl font-bold text-primary">{{ stat.value }}</p>
            <p class="mt-1 text-sm text-muted-foreground">{{ stat.label }}</p>
          </div>
        }
      </div>
    </section>

    <section class="border-y border-border bg-card">
      <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 class="font-display text-2xl font-bold">Our story</h2>
          <p class="mt-3 leading-relaxed text-muted-foreground">
            Founded in 2018, EduLearn started with a simple idea: world-class learning should not be locked behind expensive degrees or geography. Today, we serve millions of learners and thousands of organizations across the globe with a platform built for scale, security, and measurable outcomes.
          </p>
          <p class="mt-3 leading-relaxed text-muted-foreground">
            From universities and government academies to private schools and corporate L&amp;D teams, EduLearn powers continuous learning where it matters most.
          </p>
        </div>
        <div class="grid gap-5 sm:grid-cols-2">
          @for (v of values; track v.title) {
            <div class="rounded-xl border border-border bg-background p-5">
              <span class="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary"><app-icon [name]="v.icon" [size]="22" /></span>
              <h3 class="mt-3 font-semibold">{{ v.title }}</h3>
              <p class="mt-1 text-sm text-muted-foreground">{{ v.desc }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="mb-8 text-center">
        <h2 class="font-display text-2xl font-bold">Meet our leadership</h2>
        <p class="mt-2 text-muted-foreground">Experienced educators and technologists building the future of learning.</p>
      </div>
      <div class="grid grid-cols-2 gap-6 lg:grid-cols-4">
        @for (m of team; track m.id) {
          <div class="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center">
            <img [src]="m.avatar" [alt]="m.name" class="h-20 w-20 rounded-full object-cover" />
            <div>
              <p class="font-semibold">{{ m.name }}</p>
              <p class="text-sm text-muted-foreground">{{ m.title }}</p>
            </div>
          </div>
        }
      </div>
    </section>
  `,
})
export class AboutComponent {
  team = INSTRUCTORS;
  stats = [
    { value: "50M+", label: "Active learners" },
    { value: "12K+", label: "Courses" },
    { value: "190+", label: "Countries" },
    { value: "98%", label: "Satisfaction" },
  ];
  values = [
    { icon: "target", title: "Mission", desc: "Make high-quality learning accessible to everyone, everywhere." },
    { icon: "zap", title: "Vision", desc: "A world where anyone can build the skills to shape their future." },
    { icon: "users", title: "Community", desc: "A global network of learners, instructors, and organizations." },
    { icon: "shield-check", title: "Trust", desc: "Enterprise-grade security and privacy you can rely on." },
  ];
}
